import {getSharedState, getSharedStateValue, updateSharedState} from '../../states/sharedState'
import {ConnectionStates, EventTypes, MessageHeaders, MessageTypes, SubjectTypes, UserPresenceState} from "../../model"
import StateNames from "../../model/SubjectTypes"
import UserDetailsHolder from "../../utils/UserDetailsHolder"
import createStompClient from "./StompClient"
import MessageSender from "./MessageSender"
import buildMessage from "./buildMessage"
import MessageDeliveryStatus from "../../model/MessageDeliveryStatus"
import ConversationService from "./ConversationService"
import convertIncomingMessage from "./convertIncomingMessage"
import XhrRequest from "../../utils/XhrRequest";
import EventDispatcher from "../../utils/EventDispatcher"
import {closeRtcPeerConnection, dispatchWebRtcEvent, initRtcPeerConnection, sendWebRtcOffer} from "./WebRtcConnection"
import {notify} from "../../utils";
import sleep from "../../utils/sleep";
import I18nMessages from "../../utils/I18nMessages";
import VoiceCallState, {CallStateCodes} from "../../model/VoiceCallState";
import {NotificationTypes} from "../../utils/notify";
import ApplicationConfig from "../../utils/ApplicationConfig";

const notifyOutOfService = () => {
    notify(I18nMessages.Error.outOfService, NotificationTypes.error)
}

class ChatService {

    constructor() {
        this.user = UserDetailsHolder.getUserDetails()
        this.stopServiceFlag = true
        createStompClient(this.user.sessionId, this.dispatchEvent)
            .then(stomp => {
                this.stompClient = stomp
                this.messageSender = new MessageSender(this.stompClient)
                this.conversationService = new ConversationService()
                this.subscribeTopic()
                EventDispatcher.registerEventListener(EventTypes.SERVER_EXCEPTION, this.handleServerErrors)
                this.stopServiceFlag = false
            }).catch(() => this.stopServiceFlag = true)
    }

    handleServerErrors = (message) => {
        console.log('handleServerErrors >> ', message)
        let {blocking, errorMessage} = message
        if (blocking) {
            notify(errorMessage, NotificationTypes.error)
            /*buildMessage(this.user.sessionId, null, MessageTypes.TEXT, errorMessage)
                .then(m => {
                    m.isMessageOut = false
                    this.addMessage(m)
                })*/
        }
    }

    sendTextMessage(payload) {
        if (payload.length > ApplicationConfig.MAX_TEXT_MESSAGE_LENGTH) {
            notify(I18nMessages.Error.maximumMessageLenghtViolation, NotificationTypes.warn)
            return false
        }
        this.buildAndSendMessage(MessageTypes.TEXT, payload)
    }

    uploadFile = (file) => {
        if (!file) {
            throw new Error("selected file is undefined")
        }
        let data = new FormData()
        data.append('file', file)
        let {name: fileName, size: fileSize, type: fileMimeType} = file
        if (!fileMimeType || fileMimeType === '') {
            fileMimeType = "text/plain"
        }
        XhrRequest.POST("/file", data).then(fileId => {
            this.sendFileMessage({fileId, fileName, fileSize, fileMimeType})
        }).catch(error => console.error('server error >> ', error));
    }

    sendFileMessage(payload) {
        this.buildAndSendMessage(MessageTypes.FILE, payload)
    }

    buildAndSendMessage = (messageType, payload,addToMessageList=true) => {
        if (!this.isReady()) {
            notifyOutOfService()
            return
        }
        buildMessage(this.user.sessionId, null, messageType, payload).then(message => {
            if(addToMessageList) {
                this.addMessage(message)
            }
            this.getCurrentConversation().then(conversationId => {
                message.headers[MessageHeaders.CONVERSATION_ID] = conversationId
                this.messageSender.send(message)
            }).catch(e => {
                notify(e, 'error')
            })
        })
    }

    buildAndSendEvent = (eventType, payload) => {
        if (EventTypes.TYPING_STATE === eventType && !this.conversationService.isOpenConversation()) {
            return;
        }
        if (!this.isReady()) {
            notifyOutOfService()
            return
        }
        this.getCurrentConversation().then(conversationId => {
            let headers = {[MessageHeaders.EVENT_TYPE]: eventType}
            buildMessage(this.user.sessionId, conversationId, MessageTypes.EVENT, payload, headers)
                .then(this.messageSender.send)
        })
    }

    sendDelivery = (message) => {
        let payload = {
            [MessageHeaders.MESSAGE_ID]: message.headers[MessageHeaders.MESSAGE_ID],
            [MessageHeaders.DELIVERY_STATUS]: MessageDeliveryStatus.CLIENT_DELIVERY
        }
        this.buildAndSendEvent(EventTypes.MESSAGE_DELIVERY, payload)
    }

    disconnect = () => {
        if (this.isReady()) {
            this.messageSender.shutdown()
            this.conversationService.closeConversation()
            this.stompClient.disconnect()
        }
        closeRtcPeerConnection()
        this.stopServiceFlag = true
    }

    subscribeTopic = () => {
        this.stompClient.subscribe(`/queue/event-user${this.user.sessionId}`, this.processIncomingMessage)
        this.stompClient.subscribe(`/queue/message-user${this.user.sessionId}`, this.processIncomingMessage)
    }

    processIncomingMessage = (message) => {
        message.ack()
        let chatMessage = convertIncomingMessage(message)
        this.dispatchEvent(chatMessage.getEventType(), chatMessage)
    }

    getCurrentConversation = () => {
        if (!this.isReady()) {
            return Promise.reject("chatService is not ready!")
        }
        if (this.conversationService.isOpenConversation()) {
            return Promise.resolve(this.conversationService.getCurrentConversationId())
        }

        return this.conversationService.getConversation().then(conversationInfo => {
            getSharedState(SubjectTypes.PEER_PRESENCE_STATUS, UserPresenceState.ONLINE, true)
            this.dispatchEvent(EventTypes.OPEN_CONVERSATION, conversationInfo)
            return this.conversationService.getCurrentConversationId()
        })
    }
    isReady = () => {
        return !this.stopServiceFlag && this.stompClient &&
            this.stompClient.connected
    }

    startVoiceCall = () => {
        let that = this
        this.getCurrentConversation().then(conversationId => {
            initRtcPeerConnection().then(rtcConnection => {
                updateSharedState(SubjectTypes.VOICE_CALL, {state: CallStateCodes.WAITING})
                that.buildAndSendEvent(EventTypes.WEBRTC_CONNECTION_REQUEST, {})
            }).catch(error => {
                notify(error)
            })
        })
    }

    answerToCall = async (payload) => {
        const sendWebRtcResponse = (accepted) => {
            this.buildAndSendEvent(EventTypes.WEBRTC_CONNECTION_RESPONSE, {accepted})
        }
        await sleep(2000)
        //sendWebRtcResponse(false)
        initRtcPeerConnection().then((rtcConnection) => {
            console.log('initRtcPeerConnection     >>>>>>>>>>>>>>', rtcConnection, rtcConnection.getLocalStreams())
            sendWebRtcResponse(rtcConnection && rtcConnection.getLocalStreams())
        }).catch((err) => {
            sendWebRtcResponse(false)
        })
    }
    endCall = () => {
        let voiceCallState = getSharedStateValue(SubjectTypes.VOICE_CALL)
        if (voiceCallState.state === CallStateCodes.WAITING) {
            this.buildAndSendEvent(EventTypes.WEBRTC_CONNECTION_CANCEL, {})
        } else if (voiceCallState.state === CallStateCodes.CALLING) {
            this.buildAndSendEvent(EventTypes.WEBRTC_END_CALL, {})
        }
        updateSharedState(SubjectTypes.VOICE_CALL, {state: CallStateCodes.IDLE})
        return closeRtcPeerConnection()
    }
    dispatchEvent = (eventType, detail) => {
        console.log('dispatchEvent >> ', eventType, detail)
        if (eventType === EventTypes.TYPING_STATE) {
            EventDispatcher.dispatchEvent(EventTypes.TYPING_STATE, detail)
        } else if (eventType === EventTypes.MESSAGE_DELIVERY) {
            this.onMessageDelivery(detail)
        } else if (eventType === EventTypes.MESSAGE_RECEIVED) {
            this.onMessageReceived(detail)
        } else if (eventType === EventTypes.OPEN_CONVERSATION) {
            this.onOpenConversation(detail)
        } else if (eventType === EventTypes.CLOSE_CONVERSATION) {
            this.onCloseConversation(detail)
        } else if (eventType === EventTypes.SESSION_CONNECTED) {
            this.subscribeTopic()
        } else if (eventType === EventTypes.CHANGE_PRESENCE_STATUS) {
            this.onChangePeerPresenceStatus(detail)
        } else if (eventType === EventTypes.CHANGE_CONNECTION_STATE) {
            this.onChangeConnectionState(detail)
        } else if (eventType === EventTypes.WEBRTC_CONNECTION_REQUEST) {
            this.answerToCall()
        } else if (eventType === EventTypes.WEBRTC_CONNECTION_RESPONSE) {
            this.onWebRtcConnectionResponse(detail)
        } else if (eventType === EventTypes.WEBRTC_END_CALL) {
            this.endCall()
        } else if (eventType.startsWith("WEBRTC_")) {
            dispatchWebRtcEvent(eventType, detail)
        }
    }

    addMessage = (message) => {
        let messageState = this.getMessageState()
        messageState.next([...messageState.value, message])
    }

    getMessageState = () => {
        return getSharedState(StateNames.CHAT_MESSAGES, [], true)
    }
//-----------------------------------------------------------------------------
    /*
    * Message handler
    */
    onMessageDelivery = (message) => {
        let {messageId, deliveryStatus} = message.payload
        let messageState = this.getMessageState()
        let messageList = messageState.value
        messageList.filter(m => m.headers.messageId === messageId)
            .map(m => m.deliveryState = deliveryStatus)
        messageState.next([...messageList])
    }
    onMessageReceived = (message) => {
        this.addMessage(message)
        this.sendDelivery(message)
    }
    onOpenConversation = (message) => {
        if (UserDetailsHolder.isCustomerUser()) {
            getSharedState(SubjectTypes.CURRENT_AGENT, null, true).next(message)
            let {reopenedConversation, welcomeMessage} = message
            if (!reopenedConversation) {
                buildMessage(this.user.username, this.getCurrentConversation(), MessageTypes.TEXT, welcomeMessage)
                    .then(m => {
                        m.isMessageOut = false
                        this.addMessage(m)
                    })
            }
        } else {
            console.log('setCurrentConversation > ', message.payload)
            getSharedState(SubjectTypes.VOICE_CALL, new VoiceCallState(), true)
            getSharedState(SubjectTypes.PEER_PRESENCE_STATUS, UserPresenceState.ONLINE, true)
            this.conversationService.setCurrentConversation(message.payload)
        }
    }

    onCloseConversation = (message) => {
        getSharedState(SubjectTypes.CONVERSATION_STATE)
            .next({
                state: EventTypes.CLOSE_CONVERSATION,
                conversationId: message.payload.conversationId
            })
        this.disconnect()
    }
    onChangePeerPresenceStatus = ({presenceStatus}) => {
        console.log('change agent presenceStatus ', presenceStatus)
        updateSharedState(SubjectTypes.PEER_PRESENCE_STATUS, presenceStatus)
    }
    onChangeConnectionState = ({connectionState, tryCount}) => {
        if (connectionState === ConnectionStates.DISCONNECTED) {
            notifyOutOfService()
        }
        getSharedState(SubjectTypes.CONNECTION_STATE)
            .next({
                state: connectionState,
                tryCount
            })
    }
    onWebRtcConnectionResponse = ({payload}) => {
        console.log('message.payload.accepted >> ', payload)
        if (payload.accepted) {
            let currentVoiceCallState = getSharedStateValue(SubjectTypes.VOICE_CALL)
            console.log('currentVoiceCallState >> ', currentVoiceCallState)
            if (CallStateCodes.WAITING === currentVoiceCallState.state) {
                let voiceCallState = {startTime: new Date(), state: CallStateCodes.CALLING}
                updateSharedState(SubjectTypes.VOICE_CALL, voiceCallState)
                sendWebRtcOffer()
            }
            this.buildAndSendMessage(MessageTypes.TEXT,"voice call",false)
        } else {
            notify(I18nMessages.Warn.agentIsBusy, NotificationTypes.warn)
            this.endCall()
        }
    }

}

export default ChatService
