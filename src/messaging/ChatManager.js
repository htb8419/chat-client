import ChatConversationManager from './ChatConversationManager'
import chatMessageHandler from './ChatMessageHandler'
import SocketClient from './SocketClient'
import ChatMessagePublisher from './ChatMessagePublisher'
import EventDispatcher from "../util/EventDispatcher";

import {ApplicationEventTypes, EventTypes, MessageHeaders} from "../model";
import MessageDeliveryStatus from "../model/MessageDeliveryStatus";
import ChatMessageBuilder from "./ChatMessageBuilder";


class ChatManager {

    constructor() {
        this.socketClient = new SocketClient();
        this.conversationManager = new ChatConversationManager()
        this.messagePublisher = new ChatMessagePublisher(this.socketClient)
        this.messageBuilder = new ChatMessageBuilder()
        this.closedConversationFlag = false;

        EventDispatcher.registerEventListener(ApplicationEventTypes.SESSION_CONNECT, this.onSessionConnect)
        EventDispatcher.registerEventListener(ApplicationEventTypes.SESSION_DISCONNECT, this.onSessionDisconnect)
        EventDispatcher.registerEventListener(ApplicationEventTypes.SESSION_CONNECTED, this.onSessionConnected)
        EventDispatcher.registerEventListener(ApplicationEventTypes.CONNECTION_REFUSED, this.onConnectionRefused)
        EventDispatcher.registerEventListener(EventTypes.CLOSE_CONVERSATION, this.onCloseConversation)
    }

    buildAndSendMessage = (messageType, payload) => {
        return this.messageBuilder.buildMessage(messageType, payload)
            .then(message => {
                this.sendTextMessage(message)
                return message
            })
    }

    sendTextMessage = (message) => {
        if (!this.serviceReady) {
            return 0
        }
        this.conversationManager.getConversation().then((conversationId) => {
            this.messagePublisher.sendMessage(conversationId, message)
        })
    }

    buildAndSendEvent = (eventType, payload) => {
        return this.messageBuilder.buildEvent(eventType, payload)
            .then(eventMessage => {
                    if (this.serviceReady()) {
                        let conversationId = this.conversationManager.getCurrentConversation();
                        this.messagePublisher.sendEvent(conversationId, eventMessage)
                    }
                }
            )
    }

    sendDelivery = (message) => {
        if (!this.serviceReady()) {
            return 0;
        }
        let {messageId} = message.headers
        this.buildAndSendEvent(EventTypes.MESSAGE_DELIVERY,
            {
                [MessageHeaders.MESSAGE_ID]: messageId,
                [MessageHeaders.DELIVERY_STATUS]: MessageDeliveryStatus.CLIENT_DELIVERY
            });
    }

    onCloseConversation = () => {
        this.closedConversationFlag = true
        this.messagePublisher.shutdown()
        this.conversationManager.closeConversation()
        this.socketClient.disconnect()
    }

    onSessionConnect = () => {
        this.socketClient.connect()
    }

    onSessionDisconnect = () => {
        this.messagePublisher.disable()
        if (this.conversationManager.isOpenConversation()) {
            this.buildAndSendEvent(EventTypes.CLOSE_CONVERSATION, {})
                .then(() => {
                    this.conversationManager.closeConversation()
                    this.socketClient.disconnect()
                })
        } else {
            this.socketClient.disconnect()
        }

    }

    onSessionConnected = () => {
        this.socketClient.subscribeUserTopic('message', chatMessageHandler)
        this.socketClient.subscribeUserTopic('event', chatMessageHandler)
    }

    onSessionDisconnected = () => {

    }

    onConnectionRefused = () => {
        this.messagePublisher.disable()
    }

    serviceReady = () => {
        return this.socketClient.isConnected() && !this.closedConversationFlag
    }
}

export default ChatManager;
