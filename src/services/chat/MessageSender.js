import {MessageHeaders, MessageQueue} from "../../model";
import MessageValidator from '../../messaging/MessageValidator'
import MimeTypes from "../../model/MimeTypes";
import {encryptMessage} from "../../utils/Crypto";
import MessageTypes from "../../model/MessageTypes";

const SYNC_MESSAGE_QUEUE_INTERVAL = parseInt(process.env.SYNC_MESSAGE_QUEUE_INTERVAL)

const CHAT_MESSAGE_DESTINATION = "/app/textMessage";
const EVENT_MESSAGE_DESTINATION = "/app/eventMessage";

class MessageSender {

    constructor(stompClient) {
        this.insyncFlg = false
        this.syncIntervalId = null;
        this.stompClient = stompClient
        this.messageQueue = new MessageQueue()
    }

    send = ( message) => {
        MessageValidator.validate(message);
        if(message.headers[MessageHeaders.MESSAGE_TYPE]===MessageTypes.EVENT){
            this._sendMessage(message, EVENT_MESSAGE_DESTINATION)
        }else {
            message.payload = this._encryptPayload(message)
            this.messageQueue.enqueue(message);
            this.enable()
        }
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
        message.headers[MessageHeaders.MESSAGE_SENT_TIME] = Date.now();
        this.stompClient.send(destination, message.headers,message.payload);
    }

    _encryptPayload({headers, payload}) {
        let conversationId = headers[MessageHeaders.CONVERSATION_ID];
        let contentType = headers[MessageHeaders.CONTENT_TYPE];
        let messagePayload = (contentType === MimeTypes.APPLICATION_JSON) ? JSON.stringify(payload) : payload;

        return encryptMessage(messagePayload, conversationId);
    }
}

export default MessageSender
