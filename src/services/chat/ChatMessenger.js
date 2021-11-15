import createStompClient from "./StompClient";
import buildMessage from './buildMessage'
import MessageSender from "./MessageSender";
import {ApplicationEventTypes, EventTypes, MessageHeaders} from "../../model";
import MessageTypes from "../../model/MessageTypes";
import MessageDeliveryStatus from "../../model/MessageDeliveryStatus";
import ChatMessage from "../../model/ChatMessage";
import ChatApplicationEvents from "../../model/EventTypes";
import MimeTypes from "../../model/MimeTypes";
import {decryptMessage} from "../../utils/Crypto";
import getConversation from "./getConversation";
import ApplicationConfig from "../../utils/ApplicationConfig";
import ChatEventTypes from "./ChatEventTypes";


class ChatMessenger {
    constructor(serverUrl, user, eventListener) {
        this.currentConversationId = null
        this.serverUrl = serverUrl
        this.user = user
        this.eventListener = eventListener
    }

    initialize = () => {
        this.stompClient = createStompClient(ApplicationConfig.socketEndpoint, this.user.accessToken, this.user.sessionId, this.appEventCallback)
        this.messageSender = new MessageSender(this.stompClient)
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
        const  that=this
        return getConversation().then(conversationInfo => {
            that.currentConversationId = conversationInfo.conversationId
            that.appEventCallback(ApplicationEventTypes.OPENED_CONVERSATION, conversationInfo)
            return that.currentConversationId
        })
    }

    handleReceivedMessage = (message) => {
        let chatMessage = convertIncomingMessage(message)
       /* let messageConversationId = chatMessage.getConversationId()
        if (this.currentConversationId !== messageConversationId) {
            throw new Error('message.headers.conversationId is invalid , [' + messageConversationId + ']');
        }*/
        this.appEventCallback(chatMessage.getEventType(), chatMessage)
        this.sendDelivery(chatMessage)
    }

    appEventCallback = (eventType, detail) => {
        console.log('appEventCallback >> ', eventType, ' ,detail >> ', detail)
        if (eventType === ChatEventTypes.MESSAGE_RECEIVED) {
            this.eventListener(eventType, detail)
        } else if (eventType === ApplicationEventTypes.MESSAGE_RECEIVED) {
            this.eventListener(eventType, detail)
        } else if (eventType === ApplicationEventTypes.SESSION_CONNECTED) {
            this.subscribeTopic()
        }
    }
}

function convertIncomingMessage(message) {

    let eventType = message.headers[MessageHeaders.EVENT_TYPE] | ChatApplicationEvents.MESSAGE_RECEIVED
    let conversationId = message.headers[MessageHeaders.CONVERSATION_ID];
    const getMessagePayload = (message) => {
        let contentType = message.headers[MessageHeaders.CONTENT_TYPE];
        let payload = (contentType === MimeTypes.APPLICATION_JSON) ? JSON.parse(message.body) : message.body;
        if (ChatApplicationEvents.MESSAGE_RECEIVED === eventType) {
            payload = decryptMessage(payload, conversationId);
        }
        return payload;
    }
    let payload = getMessagePayload(message)
    return new ChatMessage(payload, message.headers, false)
}

export default ChatMessenger
