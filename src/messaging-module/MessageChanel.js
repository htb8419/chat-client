import {ApplicationEvents, Message, MessageHeaders, MessageQueue, MessageTypes, MimeTypes} from "./model";
import CustomEventDispatcher from "./util/CustomEventDispatcher";
import ApplicationConfig from "./ApplicationConfig";

const SYNC_MESSAGE_QUEUE_INTERVAL = parseInt(process.env.SYNC_MESSAGE_QUEUE_INTERVAL)

const CHAT_MESSAGE_DESTINATION = "/app/im";
const EVENT_MESSAGE_DESTINATION = "/app/event";

class MessageChanel {

    constructor(stompClient) {
        this.insyncFlg = false
        this.syncIntervalId = null;
        this.stompClient = stompClient
        this.messageQueue = new MessageQueue()
        let sessionId = ApplicationConfig.getConfig().getSessionId();
        stompClient.subscribe(`/queue/event-user${sessionId}`, this.receive.bind(this, MessageTypes.EVENT))
        stompClient.subscribe(`/queue/im-user${sessionId}`, this.receive.bind(this, MessageTypes.IM))
    }

    send = (message) => {
        //MessageValidator.validate(message);
        if (message.isEventMessage()) {
            this._sendMessage(message, EVENT_MESSAGE_DESTINATION)
        } else {
            this.messageQueue.enqueue(message);
            this.enable()
        }
    }

    receive = (messageType, inputMessage) => {
        inputMessage.ack()
        console.log('received message with type >> ', messageType)
        let payload = JSON.parse(inputMessage.body)
        let message = new Message(messageType, payload, inputMessage.headers, false)
        CustomEventDispatcher.dispatchEvent(ApplicationEvents.RECEIVED_MESSAGE, {message})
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
        this.stompClient.send(destination, message.headers, JSON.stringify(message.payload));
    }
}

export default MessageChanel
