import MessageTypes from "./MessageTypes";
import MessageHeaders from "./MessageHeaders";

class ChatMessage {

    constructor(payload, headers) {
        this.payload = payload;
        this.headers = headers;
    }

    static isEventMessage(message) {
        return message &&
            typeof message === 'object' &&
            message.hasOwnProperty('headers') &&
            message.headers[MessageHeaders.MESSAGE_TYPE] === MessageTypes.EVENT
    }

    static isTextMessage(message) {
        return message &&
            typeof message === 'object' &&
            message.hasOwnProperty('headers') &&
            message.headers[MessageHeaders.MESSAGE_TYPE] === MessageTypes.TEXT
    }

    static isFileMessage(message) {
        return message &&
            typeof message === 'object' &&
            message.hasOwnProperty('headers') &&
            message.headers[MessageHeaders.MESSAGE_TYPE] === MessageTypes.FILE
    }

    getMessageId() {
        return this.headers[MessageHeaders.MESSAGE_ID]
    }
}

export default ChatMessage