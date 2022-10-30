import {getSharedState, newSharedState, updateSharedState} from "../../states/sharedState";
import {SubjectTypes} from "../../model";
import MessageService from "../../messaging-module/MessageService";
import MessagingApplicationEvents from "../../messaging-module/model/ApplicationEvents";
import {notify} from "../../utils";
import {NotificationTypes} from "../../utils/notify";


class ChatApplication {

    constructor() {
        this.messageService = null
        this.meetingInfo = null
    }

    initial = () => {
        this._initSharedState()
        this._initialMessageService()
    }
    _initSharedState = () => {
        newSharedState(SubjectTypes.CURRENT_AGENT)
        newSharedState(SubjectTypes.CONNECTION_STATE)
        newSharedState(SubjectTypes.ONLINE_AGENT_LIST, [])
        newSharedState(SubjectTypes.CHAT_MESSAGES, [])
        newSharedState(SubjectTypes.TYPING_STATE, 'STOP')
    }
    _initialMessageService = () => {
        const instantMessagingOptions = {
            serverUrl: `${process.env.REACT_APP_CHAT_SERVER}`,
            accessToken: window.userDetail.accessToken,
            retryConnect: {
                tryCount: 10,
                delayTime: 3
            }
        }
        MessageService.createInstance(instantMessagingOptions, this.messageEventHandler).then(messageService => {
            this.messageService = messageService
            messageService.getOnlineAgents().then(onlineAgents => {
                messageService.connect()
                updateSharedState(SubjectTypes.ONLINE_AGENT_LIST, onlineAgents)
            }).catch(this.handleException)
        }).catch(this.handleException)
    }

    messageEventHandler = (eventType, detail) => {
        console.log('Handle event > ', eventType, detail)
        if (MessagingApplicationEvents.TYPING_STATE === eventType) {
            updateSharedState(SubjectTypes.TYPING_STATE, detail.message.payload.state)
        } else if (MessagingApplicationEvents.RECEIVED_MESSAGE === eventType) {
            this.addMessage(detail.message)
        } else if (MessagingApplicationEvents.MESSAGE_DELIVERY === eventType) {
            this.updateDeliveryState(detail.message)
        } else if (MessagingApplicationEvents.CHANGE_CONNECTION_STATE === eventType) {
            updateSharedState(SubjectTypes.CONNECTION_STATE, detail)
        }
    }
    updateDeliveryState = (message) => {
        let {messageId, deliveryStatus} = message.payload
        let messageState = getSharedState(SubjectTypes.CHAT_MESSAGES)
        let messageList = messageState.value
        messageList.filter(m => m.headers.messageId === messageId)
            .map(m => m.deliveryState = deliveryStatus)
        updateSharedState(SubjectTypes.CHAT_MESSAGES, [...messageList])
    }
    addMessage = (message) => {
        let messageState = getSharedState(SubjectTypes.CHAT_MESSAGES)
        updateSharedState(SubjectTypes.CHAT_MESSAGES, [...messageState.value, message])
    }
    sendFile = async (file) => {
        let {meetingId} = await this.getMeeting()
        this.messageService.uploadFile(meetingId, file)
            .then(message => {
                this.addMessage(message)
                this.messageService.sendMessage(message)
            }).catch(this.handleException);
    }
    sendTextMessage = (textMessage, beforeSend) => {
        this.getMeeting().then(({meetingId}) => {
            this.messageService.buildTextMessage(meetingId, textMessage).then(message => {
                if (beforeSend) {
                    beforeSend.call(null, message)
                }
                this.messageService.sendMessage(message)
            })
        })
    }
    getMeeting = async () => {
        if (this.meetingInfo) {
            return this.meetingInfo
        }
        return this.messageService.createMeeting().then(meetingInfo => {
            this.meetingInfo = meetingInfo
            let {agentNickname, agentProfileImage} = meetingInfo
            updateSharedState(SubjectTypes.CURRENT_AGENT, {
                agentNickname, agentProfileImage
            })
            return meetingInfo
        }).catch(this.handleException)
    }

    handleException = (ex) => {
        console.error('system.error >> ', ex)
        if (Array.isArray(ex) && ex.length > 0) {
            notify(ex[0].message, NotificationTypes.error)
        } else if (ex && ex.errorCode && ex.message) {
            notify(ex.message, NotificationTypes.error)
        } else {
            notify('system.error', NotificationTypes.error)
        }
    }
}

export default ChatApplication