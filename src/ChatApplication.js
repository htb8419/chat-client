import {getSharedState, newSharedState, updateSharedState} from "./states/sharedState";
import {SubjectTypes} from "./model";

import {initializeApp, CommunicationClient, MessagingEnums} from '@dms-im/messaging-service'

import {notify} from "./utils";
import {NotificationTypes} from "./utils/notify";

class ChatApplication {

    initial = async () => {
        newSharedState(SubjectTypes.CURRENT_AGENT)
        newSharedState(SubjectTypes.CONNECTION_STATE)
        newSharedState(SubjectTypes.ONLINE_AGENT_LIST, [])
        newSharedState(SubjectTypes.CHAT_MESSAGES, [])
        newSharedState(SubjectTypes.TYPING_STATE, 'STOP')

        try {
            let {roomId, accessToken} = window.userDetail
            const instantMessagingOptions = {
                serverUrl: `${process.env.REACT_APP_CHAT_SERVER}`, callback: this.handleChatEvent, accessToken, roomId
            }

            initializeApp(instantMessagingOptions)
            window.communicationClient = new CommunicationClient();

            window.addEventListener('beforeunload', (event) => {
                event.preventDefault();
                if (window.communicationClient) {
                    window.communicationClient.endCall(true)
                }
                event.returnValue = true
            })
        } catch (ex) {
            console.error(ex)
            if (ex.code && ex.message) {
                alert('messaging error : ' + ex.message)
            }
        }
    }

    sendInstantMessage = (text, fileItem, beforeSend) => {
        window.communicationClient.sendMessage(text, fileItem).then(message => {
            if (beforeSend) {
                beforeSend.call(null, message)
            }
        }).catch(this.handleException)
    }

    voiceCall = () => {
        window.communicationClient.makeCall()
    }
    endCall = () => {
        window.communicationClient.endCall()
    }
    startTyping = () => {
        window.communicationClient.changeTypingState(MessagingEnums.typingState.START_TYPING)
    }

    //#--------------------- Handle Chat Event ---------------------#//
    handleChatEvent = (eventType, detail) => {
        if (!window.communicationClient || window.communicationClient.roomId !== detail.room) {
            return
        }
        if (MessagingEnums.ApplicationEvents.CALL_STATE_CHANGE === eventType) {
        }
        if (MessagingEnums.ApplicationEvents.TYPING_STATE === eventType) {
            updateSharedState(SubjectTypes.TYPING_STATE, detail)
        } else if (MessagingEnums.ApplicationEvents.RECEIVED_MESSAGE === eventType) {
            this.addMessage(detail)
        } else if (MessagingEnums.ApplicationEvents.MESSAGE_DELIVERY === eventType) {
            this.updateDeliveryState(detail)
        } else if (MessagingEnums.ApplicationEvents.CONNECTION_STATE_CHANGE === eventType) {
            updateSharedState(SubjectTypes.CONNECTION_STATE, detail)
        } else if (MessagingEnums.ApplicationEvents.PRESENCE_STATE_CHANGE === eventType) {
            if (detail.presence === 'ONLINE') {
                //Todo anything
            }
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
    communicationClient = () => {
        return window.communicationClient
    }
}

export default ChatApplication