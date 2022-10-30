import {getSharedState, newSharedState, updateSharedState} from "../../states/sharedState";
import {EventTypes, SubjectTypes} from "../../model";
import MessageService from "../../messaging-module/MessageService";
import MessagingApplicationEvents from "../../messaging-module/model/ApplicationEvents";
import EventDispatcher from "../../utils/EventDispatcher";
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
    }
    _initialMessageService = () => {
        const instantMessagingOptions = {
            serverUrl: 'https://127.0.0.1:9000',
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

            })
        }).catch(ex => {
            if(ex.message){
                notify(ex.message,NotificationTypes.error)
            }
            //postMessageToParent(WindowEvents.ERROR, {message: ex['message'] || I18nMessages.Error.internalServiceError})
        })
    }

    messageEventHandler = (eventType, detail) => {
        console.log('Handle event > ', eventType, detail)
        if (MessagingApplicationEvents.RECEIVED_MESSAGE === eventType) {
            EventDispatcher.dispatchEvent(EventTypes.TYPING_STATE, detail)
        } else if (MessagingApplicationEvents.RECEIVED_MESSAGE === eventType) {
            let messageState = getSharedState(SubjectTypes.CHAT_MESSAGES)
            updateSharedState(SubjectTypes.CHAT_MESSAGES, [...messageState.value, detail.message])
        } else if (MessagingApplicationEvents.MESSAGE_DELIVERY === eventType) {
            let {messageId, deliveryStatus} = detail.message.payload
            let messageState = getSharedState(SubjectTypes.CHAT_MESSAGES)
            let messageList = messageState.value
            messageList.filter(m => m.headers.messageId === messageId)
                .map(m => m.deliveryState = deliveryStatus)
            updateSharedState(SubjectTypes.CHAT_MESSAGES, [...messageList])
        } else if (MessagingApplicationEvents.CHANGE_CONNECTION_STATE === eventType) {
            updateSharedState(SubjectTypes.CONNECTION_STATE, detail)
        }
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
    getMeeting = () => {
        return new Promise((resolve) => {
            if (this.meetingInfo) {
                resolve(this.meetingInfo)
            } else {
                this.messageService.createMeeting().then(meetingInfo => {
                    this.meetingInfo = meetingInfo
                    let {meetingId, agentNickname, agentProfileImage} = meetingInfo
                    updateSharedState(SubjectTypes.CURRENT_AGENT, {
                        agentNickname, agentProfileImage
                    })
                    resolve(meetingId)
                })
            }
        })
    }
}

export default ChatApplication