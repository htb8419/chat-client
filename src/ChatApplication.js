import {getSharedState, newSharedState, updateSharedState} from "./states/sharedState";
import {SubjectTypes} from "./model";

import {ApplicationEvents as MessagingApplicationEvents} from "./messaging-module/model";
import {notify} from "./utils";
import {NotificationTypes} from "./utils/notify";
import {initialMessageService} from "./messaging-module";


class ChatApplication {

    constructor() {
        this.messageService = null
        this.meetingInfo = null
    }

    initial = () => {
        newSharedState(SubjectTypes.CURRENT_AGENT)
        newSharedState(SubjectTypes.CONNECTION_STATE)
        newSharedState(SubjectTypes.ONLINE_AGENT_LIST, [])
        newSharedState(SubjectTypes.CHAT_MESSAGES, [])
        newSharedState(SubjectTypes.TYPING_STATE, 'STOP')

        const instantMessagingOptions = {
            serverUrl: `${process.env.REACT_APP_CHAT_SERVER}`,
            accessToken: window.userDetail.accessToken,
            callback: this.handleChatEvent
        }
        try {
            initialMessageService(instantMessagingOptions)
                .then(messageService => {
                    this.messageService = messageService
                    messageService.getOnlineAgents().then(onlineAgents => {
                        messageService.connect()
                        updateSharedState(SubjectTypes.ONLINE_AGENT_LIST, onlineAgents)
                    }).catch(this.handleException)
                }).catch(this.handleException)
        }catch (ex) {
            if(ex.code && ex.message){
                alert('messaging error : '+ex.message)
            }
        }

    }

    sendFile = (file) => {
        this.getMeeting().then(({meetingId}) => {
            meetingId && this.messageService.buildFileMessage(meetingId, file).then(message => {
                this.addMessage(message)
                this.messageService.sendMessage(message)
            }).catch(this.handleException);
        }).catch(this.handleException)
    }

    sendTextMessage = (text, beforeSend) => {
        this.getMeeting().then(({meetingId}) => {
            (meetingId) && this.messageService.buildTextMessage(meetingId, text).then(message => {
                if (beforeSend) {
                    beforeSend.call(null, message)
                }
                this.messageService.sendMessage(message)
            }).catch(this.handleException)
        }).catch(this.handleException)
    }

    voiceCall = () => {
        this.getMeeting().then(({meetingId}) => this.messageService.call(meetingId))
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
        })
    }

    //#--------------------- Handle Chat Event ---------------------#//
    handleChatEvent = (eventType, detail) => {
        console.log('handleChatEvent > ', eventType, detail)
        if (MessagingApplicationEvents.TYPING_STATE === eventType) {
            updateSharedState(SubjectTypes.TYPING_STATE, detail.message.payload.state)
        } else if (MessagingApplicationEvents.RECEIVED_MESSAGE === eventType) {
            this.addMessage(detail.message)
        } else if (MessagingApplicationEvents.MESSAGE_DELIVERY === eventType) {
            this.updateDeliveryState(detail.message)
        } else if (MessagingApplicationEvents.CONNECTION_STATE_CHANGE === eventType) {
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
    handleException = (ex) => {
        if (ex && ex.errorCode && ex.message) {
            notify(ex.message, NotificationTypes.error)
        } else {
            console.error('system.error >> ', ex)
            notify('system.error', NotificationTypes.error)
        }
    }
}

export default ChatApplication