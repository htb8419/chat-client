import {getSharedState} from '../../states/sharedState'
import MessageTypes from "../../model/MessageTypes";
import StateNames from "../../model/SubjectTypes";
import ChatApplicationEvents from "../../model/EventTypes";
import ChatMessenger from "./ChatMessenger";
import UserDetailsHolder from "../../utils/UserDetailsHolder";
import ApplicationConfig from "../../utils/ApplicationConfig";
import {ApplicationEventTypes} from "../../model";

class ChatService {

    constructor() {
        let currentUser = UserDetailsHolder.getUserDetails()
        this.chatMessenger = new ChatMessenger(ApplicationConfig.serverUrl, currentUser,this.dispatchChatEvent)
        this.chatMessenger.initialize()
    }

    sendTextMessage(payload) {
        this.sendMessage(MessageTypes.TEXT, payload)
    }

    sendFileMessage(payload) {
        this.sendMessage(MessageTypes.FILE, payload)
    }

    sendMessage(messageType, payload) {
        this.chatMessenger.buildAndSendMessage(messageType, payload)
            .then((message) => {
                let messageState = this.getMessageState();
                messageState.next([...messageState.value, message])
            });
    }

    receivedMessage=(message)=> {
        let messageState = this.getMessageState();
        messageState.next([...messageState.value, message])
    }
    changeDeliveryStatus=(message)=>{
        let {messageId, deliveryStatus} = message.payload;
        let messageState = this.getMessageState();
        let messageList = messageState.value;
        messageList.filter(m => m.headers.messageId === messageId)
            .map(m => m.deliveryState = deliveryStatus)
        messageState.next([...messageList])
    }

    dispatchChatEvent = (eventType,detail) => {
        if (eventType === ChatApplicationEvents.MESSAGE_DELIVERY) {
            this.changeDeliveryStatus(detail)
        }else if (eventType === ApplicationEventTypes.MESSAGE_RECEIVED) {
            this.receivedMessage(detail)
        }else if (eventType === ChatApplicationEvents.OPEN_CONVERSATION) {
            //console.log("openConversation >> ", message.payload)
        }
    }

    getMessageState() {
        return getSharedState(StateNames.CHAT_MESSAGES, [], true);
    }
}

export default ChatService
