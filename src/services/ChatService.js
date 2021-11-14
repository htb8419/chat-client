import {getSharedState} from '../states/sharedState'
import MessageTypes from "../model/MessageTypes";
import StateNames from "../model/SubjectTypes";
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
            .then((message) => {
                let messageState = ChatService.getMessageState();
                messageState.next([...messageState.value,message])
            });
    }

    static receivedMessage(message) {
        window.chatManager.sendDelivery(message)
        let messageState = ChatService.getMessageState();
        messageState.next([...messageState.value,message])
    }

    static receivedEventMessage(eventType, message) {
        console.log("receivedEventMessage >> ",eventType, message)
        if (eventType === ChatApplicationEvents.MESSAGE_DELIVERY) {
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
        return getSharedState(StateNames.CHAT_MESSAGES, [], true);
    }
}

export default ChatService
