import {MessageHeaders, MessageQueue} from "./model";
import MessageValidator from './util/MessageValidator'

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
        if(message.isEventMessage()){
            this._sendMessage(message, EVENT_MESSAGE_DESTINATION)
        }else {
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
}

export default MessageSender
