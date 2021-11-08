import {getState,} from '../states/sharedState'
import MessageTypes from "../model/MessageTypes";
import StateNames from "../model/StateNames";
import ChatApplicationEvents from "../model/EventTypes";


class ChatService {
    static sendTextMessage(payload) {
        ChatService.sendMessage(MessageTypes.TEXT, payload)
    }

    static sendMessage(messageType, payload) {

        window.chatManager.buildAndSendMessage(messageType, payload)
            .then(message => {
                let sentTime = new Date().toLocaleTimeString('en-US', {hour12: false})
                let messageState = ChatService.getMessageState();
                messageState.next([...messageState.value, {...message, sentTime, isMessageOut: true}])
            });
    }

    static receivedMessage(eventType, message) {
        if (eventType === ChatApplicationEvents.MESSAGE_RECEIVED) {
            let sentTime = new Date().toLocaleTimeString('en-US', {hour12: false})
            let messageState = ChatService.getMessageState();
            messageState.next([...messageState.value, {...message, sentTime, isMessageOut: false}])
        }
    }

    static getMessageState() {
        return getState(StateNames.MESSAGES, []);
    }
}

export default ChatService
