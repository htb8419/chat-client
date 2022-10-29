import MessageHeaders from "./MessageHeaders";
import {MessageTypes} from "./index";

class Message {

    constructor(payload, headers, isMessageOut = true) {
        this.payload = payload;
        this.headers = headers;
        this.isMessageOut = isMessageOut
        this._messageTime = new Date().toLocaleTimeString('en-US', {hour12: false})
    }

    get messageTime() {
        return this._messageTime
    }

    getMessageType() {
        return this.getHeaderValue(MessageHeaders.MESSAGE_TYPE)
    }

    getEventType() {
        return this.headers[MessageHeaders.EVENT_TYPE]
    }

    getConversationId() {
        return this.headers[MessageHeaders.CONVERSATION_ID]
    }

    getMessageId() {
        return this.headers[MessageHeaders.MESSAGE_ID]
    }

    getHeaderValue(header) {
        return this.headers ? this.headers[header] : undefined
    }

    isEventMessage() {
        return this.getMessageType() === MessageTypes.EVENT
    }

    isTextMessage() {
        return this.getMessageType() === MessageTypes.TEXT
    }

    isFileMessage() {
        return this.getMessageType() === MessageTypes.FILE
    }
}

export default Message
