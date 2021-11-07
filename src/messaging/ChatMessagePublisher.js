import {MessageHeaders, MessageQueue} from "../model";
import MessageValidator from './MessageValidator'
import MimeTypes from "../model/MimeTypes";
import {encryptMessage} from "../util/Crypto";

const SYNC_MESSAGE_QUEUE_INTERVAL = parseInt(process.env.SYNC_MESSAGE_QUEUE_INTERVAL)

const CHAT_MESSAGE_DESTINATION = "/app/textMessage";
const EVENT_MESSAGE_DESTINATION = "/app/eventMessage";

class ChatMessagePublisher {

    constructor(socketClient) {
        this.insyncFlg = false
        this.syncIntervalId = null;
        this.messageQueue = new MessageQueue()
        this.socketClient = socketClient
    }

    sendMessage = (conversationId, message) => {
        message.headers[MessageHeaders.CONVERSATION_ID] = conversationId
        message.payload = this._encryptPayload(message)
        this.messageQueue.enqueue(message);
        this.enable()
    }

    sendEvent = (conversationId, eventMessage) => {
        eventMessage.headers[MessageHeaders.CONVERSATION_ID] = conversationId
        this._sendMessage(eventMessage, EVENT_MESSAGE_DESTINATION)
    }

    enable = () => {
        if (!this.syncIntervalId) {
            this.syncIntervalId = setInterval(this._syncMessageQueue, SYNC_MESSAGE_QUEUE_INTERVAL)
        }
    }

    disable = () => {
        if (this.syncIntervalId) {
            clearInterval(this.syncIntervalId)
            this.syncIntervalId = null;
        }
    }

    shutdown = () => {
        this.messageQueue.clear()
        this.disable()
    }

    _syncMessageQueue = () => {
        if (this.insyncFlg
            || this.messageQueue.isEmpty()) {
            return 0;
        }
        try {
            this.insyncFlg = true;
            let messages = this.messageQueue.getMessages();

            messages.forEach((msg) => {
                this._sendMessage(msg, CHAT_MESSAGE_DESTINATION)
                this.messageQueue.dequeue()
            });
            this.insyncFlg = false;
        } catch (e) {
            //todo handle exception
            console.error('handle server error >> ', e);
            throw e
        }
    }

    _sendMessage(message, destination) {
        MessageValidator.validate(message);
        message.headers[MessageHeaders.MESSAGE_SENT_TIME] = Date.now();
        this.socketClient.send(destination, message);
    }

    _encryptPayload({headers, payload}) {
        let conversationId = headers[MessageHeaders.CONVERSATION_ID];
        let contentType = headers[MessageHeaders.CONTENT_TYPE];
        let messagePayload = (contentType === MimeTypes.APPLICATION_JSON) ? JSON.stringify(payload) : payload;

        return encryptMessage(messagePayload, conversationId);
    }
}

export default ChatMessagePublisher