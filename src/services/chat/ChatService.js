import {getSharedState} from '../../states/sharedState'
import MessageTypes from "../../model/MessageTypes";
import StateNames from "../../model/SubjectTypes";
import ChatApplicationEvents from "../../model/EventTypes";
import UserDetailsHolder from "../../utils/UserDetailsHolder";
import ApplicationConfig from "../../utils/ApplicationConfig";
import {ApplicationEventTypes, EventTypes, MessageHeaders} from "../../model";
import createStompClient from "./StompClient";
import MessageSender from "./MessageSender";
import buildMessage from "./buildMessage";
import MessageDeliveryStatus from "../../model/MessageDeliveryStatus";
import getConversation from "./getConversation";
import ChatEventTypes from "./ChatEventTypes";
import convertIncomingMessage from "./convertIncomingMessage";

class ChatService {

    constructor() {
        this.currentConversationId = null
        this.user = UserDetailsHolder.getUserDetails()
        this.stompClient = createStompClient(ApplicationConfig.socketEndpoint, this.user.accessToken, this.user.sessionId, this.appEventCallback)
        this.messageSender = new MessageSender(this.stompClient)
    }

    sendTextMessage(payload) {
        this.sendMessage(MessageTypes.TEXT, payload)
    }

    sendFileMessage(payload) {
        this.sendMessage(MessageTypes.FILE, payload)
    }

    sendMessage(messageType, payload) {
        this.buildAndSendMessage(messageType, payload)
            .then((message) => {
                let messageState = this.getMessageState();
                messageState.next([...messageState.value, message])
            });
    }

    buildAndSendMessage = (messageType, payload) => {
        return this.getCurrentConversation().then(conversationId => {
            return buildMessage(this.user.username, conversationId, messageType, payload)
                .then(message => {
                    this.messageSender.send(message)
                    return message
                })
        })
    }

    buildAndSendEvent = (eventType, payload) => {
        this.getCurrentConversation().then(conversationId => {
            let headers = {[MessageHeaders.EVENT_TYPE]: eventType}
            buildMessage(this.user.username, conversationId, MessageTypes.EVENT, payload, headers)
                .then(this.messageSender.send)
        })
    }

    sendDelivery = (message) => {
        let payload = {
            [MessageHeaders.MESSAGE_ID]: message.headers[MessageHeaders.MESSAGE_ID],
            [MessageHeaders.DELIVERY_STATUS]: MessageDeliveryStatus.CLIENT_DELIVERY
        }
        this.buildAndSendEvent(EventTypes.MESSAGE_DELIVERY, payload);
    }

    subscribeTopic = () => {
        this.stompClient.subscribe(`/queue/event-user${this.user.sessionId}`, this.handleReceivedMessage);
        this.stompClient.subscribe(`/queue/message-user${this.user.sessionId}`, this.handleReceivedMessage);
    }

    getCurrentConversation = () => {
        if (this.currentConversationId) {
            return Promise.resolve(this.currentConversationId);
        }
        const that = this
        return getConversation().then(conversationInfo => {
            that.currentConversationId = conversationInfo.conversationId
            that.appEventCallback(ApplicationEventTypes.OPENED_CONVERSATION, conversationInfo)
            return that.currentConversationId
        })
    }

    handleReceivedMessage = (message) => {
        let chatMessage = convertIncomingMessage(message)
        this.appEventCallback(chatMessage.getEventType(), chatMessage)
        this.sendDelivery(chatMessage)
    }

    appEventCallback = (eventType, detail) => {
        console.log('appEventCallback >> ', eventType, ' ,detail >> ', detail)
        if (eventType === ChatEventTypes.MESSAGE_DELIVERY) {
            this.changeDeliveryStatus(detail)
        } else if (eventType === ApplicationEventTypes.MESSAGE_RECEIVED) {
            this.receivedMessage(detail)
        } else if (eventType === ApplicationEventTypes.SESSION_CONNECTED) {
            this.subscribeTopic()
        }
    }

    receivedMessage = (message) => {
        let messageState = this.getMessageState();
        messageState.next([...messageState.value, message])
    }
    changeDeliveryStatus = (message) => {
        let {messageId, deliveryStatus} = message.payload;
        let messageState = this.getMessageState();
        let messageList = messageState.value;
        messageList.filter(m => m.headers.messageId === messageId)
            .map(m => m.deliveryState = deliveryStatus)
        messageState.next([...messageList])
    }
    getMessageState=()=>{
        return  getSharedState(StateNames.CHAT_MESSAGES, [], true)
    }
}

class ChatStateManager {

    constructor() {
        this.messageState = getSharedState(StateNames.CHAT_MESSAGES, [], true)
    }
    addMessage=(message)=>{
       this.messageState.next([...this.messageState.value, message])
    }

}

export default ChatService
