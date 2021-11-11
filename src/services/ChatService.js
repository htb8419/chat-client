import {getSharedState} from '../states/sharedState'
import MessageTypes from "../model/MessageTypes";
import StateNames from "../model/StateNames";
import ChatApplicationEvents from "../model/EventTypes";


class ChatService {
    static sendTextMessage(payload) {
        ChatService.sendMessage(MessageTypes.TEXT, payload)
    }

    static sendFileMessage(payload) {
        ChatService.sendMessage(MessageTypes.FILE, payload)
    }

    static sendMessage(messageType, payload) {

        window.chatManager.buildAndSendMessage(messageType, payload)
            .then(message => {
                let sentTime = new Date().toLocaleTimeString('en-US', {hour12: false})
                let newMessage = {
                    ...message,
                    sentTime,
                    isMessageOut: true
                }
                let messageState = ChatService.getMessageState();
                messageState.next([...messageState.value, newMessage])
            });
    }

    static receivedMessage(eventType, message) {

        if (eventType === ChatApplicationEvents.MESSAGE_RECEIVED) {
            window.chatManager.sendDelivery(message)
            let sentTime = new Date().toLocaleTimeString('en-US', {hour12: false})
            let messageState = ChatService.getMessageState();
            messageState.next([...messageState.value, {...message, sentTime, isMessageOut: false}])
        } else if (eventType === ChatApplicationEvents.MESSAGE_DELIVERY) {
            let {messageId, deliveryStatus} = message.payload;
            let messageState = ChatService.getMessageState();
            let messageList = messageState.value;
            messageList.filter(m => m.headers.messageId === messageId)
                .map(m => m.deliveryState = deliveryStatus)
            messageState.next([...messageList])
        } else if (eventType === ChatApplicationEvents.OPEN_CONVERSATION) {
            console.log("openConversation >> ", message.payload)

        }
    }

    static getMessageState() {
        return getSharedState(StateNames.MESSAGES, []);
    }
}

export default ChatService
