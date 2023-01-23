import {getSharedState, newSharedState, updateSharedState} from "./states/sharedState";
import {SubjectTypes} from "./model";

import {
    CommunicationService,
    getRoomInfo,
    initializeApp,
    MessageService,
    MessagingEnums
} from 'messaging-service-client'
import {notify} from "./utils";
import {NotificationTypes} from "./utils/notify";


class ChatApplication {

    constructor() {
        this.messageService = null
    }

    initial = async () => {
        newSharedState(SubjectTypes.CURRENT_AGENT)
        newSharedState(SubjectTypes.CONNECTION_STATE)
        newSharedState(SubjectTypes.ONLINE_AGENT_LIST, [])
        newSharedState(SubjectTypes.CHAT_MESSAGES, [])
        newSharedState(SubjectTypes.TYPING_STATE, 'STOP')
        console.log('accessToken >>> ', window.userDetail['accessToken'])
        let userInfo = this.getUserInfo(window.userDetail['accessToken']);


        const instantMessagingOptions = {
            serverUrl: `${process.env.REACT_APP_CHAT_SERVER}`,
            callback: this.handleChatEvent
        }
        try {
            initializeApp(instantMessagingOptions)
            this.roomInfo = await getRoomInfo(userInfo.username === "1290850992_2" ? "805187" : "051126")
            this.messageService = new MessageService()
            this.communicationService = new CommunicationService(this.messageService, this.roomInfo.roomId);
            console.log('this.communicationService  >>', this.communicationService)
            /*
            messageService.getOnlineAgents().then(onlineAgents => {
                updateSharedState(SubjectTypes.ONLINE_AGENT_LIST, onlineAgents)
            }).catch(this.handleException)*/
        } catch (ex) {
            console.error(ex)
            if (ex.code && ex.message) {
                alert('messaging error : ' + ex.message)
            }
        }

    }

    sendFile = (file) => {
        let {roomId} = this.getRoomInfo()
        this.messageService.buildFileMessage(roomId, file).then(message => {
            this.addMessage(message)
            this.messageService.sendMessage(message)
        }).catch(this.handleException)
    }

    sendTextMessage = (text, beforeSend) => {
        let {roomId} = this.getRoomInfo()
        this.messageService.buildTextMessage(roomId, text).then(message => {
            if (beforeSend) {
                beforeSend.call(null, message)
            }
            this.messageService.sendMessage(message)
        }).catch(this.handleException)
    }

    voiceCall = () => {
        this.communicationService.makeCall()
    }
    endCall = () => {
        this.communicationService.endCall()
    }
    startTyping = () => {
        this.messageService.changeTypingState(this.roomInfo.roomId, MessagingEnums.typingState.START_TYPING)
    }
    getRoomInfo = () => {
        return this.roomInfo
    }

    //#--------------------- Handle Chat Event ---------------------#//
    handleChatEvent = (eventType, detail) => {
        let {room} = detail
        if (room && room !== this.roomInfo.roomId) {
            return
        }
        if (MessagingEnums.ApplicationEvents.TYPING_STATE === eventType) {
            updateSharedState(SubjectTypes.TYPING_STATE, detail)
        } else if (MessagingEnums.ApplicationEvents.RECEIVED_MESSAGE === eventType) {
            this.addMessage(detail)
        } else if (MessagingEnums.ApplicationEvents.MESSAGE_DELIVERY === eventType) {
            this.updateDeliveryState(detail)
        } else if (MessagingEnums.ApplicationEvents.CONNECTION_STATE_CHANGE === eventType) {
            updateSharedState(SubjectTypes.CONNECTION_STATE, detail)
        }
    }
    updateDeliveryState = (message) => {
        let {clientMessageId, state} = message
        let messageState = getSharedState(SubjectTypes.CHAT_MESSAGES)
        let messageList = messageState.value
        messageList.filter(m => m['clientMessageId'] === clientMessageId)
            .map(m => m.deliveryState = state)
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
    getUserInfo = (accessToken) => {
        let tokenClaim = accessToken.split('.');
        return JSON.parse(window.atob(tokenClaim[1]));
    }
}

export default ChatApplication