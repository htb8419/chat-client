import {ApplicationEvents, Errors, DeliveryStatus,EventTypes, MessageHeaders, MimeTypes} from "./model"
import {CustomEventDispatcher, FileUploader, Logger, MessageBuilder, XhrRequest} from "./util"
import MessageSender from "./MessageSender"
import SocketConnection from "./SocketConnection"
import ApplicationConfig from "./ApplicationConfig";
import IncomingMessageHandler from "./IncomingMessageHandler";


class MessageService {

    constructor(callback) {
        this.callback = callback
        CustomEventDispatcher.registerEventListener(ApplicationEvents.RECEIVED_MESSAGE, this.handleAppEvents)
        CustomEventDispatcher.registerEventListener(ApplicationEvents.MESSAGE_DELIVERY, this.handleAppEvents)
        CustomEventDispatcher.registerEventListener(ApplicationEvents.CONNECTION_STATE_CHANGE, this.handleAppEvents)
    }

    createMeeting = () => {
        return XhrRequest.POST("/conversation", [{user: 'test'}], {
            [MessageHeaders.CONTENT_TYPE]: MimeTypes.APPLICATION_JSON
        }).then(meetingInfo => {
            let {
                conversationId: meetingId,
                welcomeMessage,
                agentNickname,
                agentImage: agentProfileImage
            } = meetingInfo
            return {
                meetingId,
                welcomeMessage,
                agentNickname,
                agentProfileImage
            }
        })
    }

    getOnlineAgents = () => {
        return XhrRequest.GET("/onlineAgents")
    }

    connect = () => {
        new SocketConnection().connect()
    }
    disconnect = () => {

    }

    buildEventMessage = (meetingId, eventType, payload) => {
        return MessageBuilder.eventMessage(meetingId, eventType, payload)
    }
    buildTextMessage = (meetingId, text) => {
        return MessageBuilder.textMessage(meetingId, text)
    }
    buildFileMessage = (meetingId, file) => {
        return FileUploader.upload(file).then(fileInfo => {
            return MessageBuilder.fileMessage(meetingId,fileInfo)
        })
    }
    sendMessage = (message) => {
        this.messageSender.send(message)
    }

    startVoiceCall = () => {
        /*initRtcPeerConnection().then(rtcConnection => {
            updateSharedState(SubjectTypes.VOICE_CALL, {state: CallStateCodes.WAITING})
            that.buildAndSendEvent(EventTypes.WEBRTC_CONNECTION_REQUEST, {})
        }).catch(error => {

        })*/
    }

    //#-------------------- Handle Events --------------------#//
    handleAppEvents = ({type: eventType, detail}) => {
        if (eventType === ApplicationEvents.RECEIVED_MESSAGE) {
            let {message} = detail;
            this.onReceivedMessage(message)
            if (message.isEventMessage()) {
                eventType = message.getEventType()
            }
        } else if (eventType === ApplicationEvents.CONNECTION_STATE_CHANGE) {
            this.onChangeConnectionState(detail)
            let {stompClient, ...restProps} = detail
            detail = {
                ...restProps
            }
        }
        this.callback(eventType, detail)
    }
    onReceivedMessage = (message) => {
        if (message.isEventMessage()) {
            return
        }
        let payload = {
            [MessageHeaders.MESSAGE_ID]: message.headers[MessageHeaders.MESSAGE_ID],
            [MessageHeaders.DELIVERY_STATUS]: DeliveryStatus.CLIENT_DELIVERY
        }
        this.buildEventMessage(message.headers[MessageHeaders.CONVERSATION_ID], EventTypes.MESSAGE_DELIVERY, payload).then(this.sendMessage)
    }
    onChangeConnectionState = (detail) => {
        let {stompClient, connected} = detail
        if (stompClient && connected) {
            let {sessionId} = ApplicationConfig.getConfig();
            stompClient.subscribe(`/queue/event-user${sessionId}`, IncomingMessageHandler)
            stompClient.subscribe(`/queue/message-user${sessionId}`, IncomingMessageHandler)
            this.messageSender = new MessageSender(stompClient)
        }
    }

    static createInstance(options, callback) {
        ApplicationConfig.createInstance(options);
        return login().then(() => new MessageService(callback))
    }
}

function login() {
    let {serverUrl, accessToken} = ApplicationConfig.getConfig()
    return XhrRequest.GET(`${serverUrl}/me`, {"Authorization": `bearer ${accessToken}`})
        .catch(ex => {
            Logger.error({...Errors.NETWORK_CONNECTION_ERROR, detail: ex})
            throw Errors.NETWORK_CONNECTION_ERROR
        })
}


export default MessageService