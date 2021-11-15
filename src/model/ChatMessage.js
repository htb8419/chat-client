import MessageTypes from "./MessageTypes";
import MessageHeaders from "./MessageHeaders";
import {ApplicationEventTypes} from "./index";

class ChatMessage {

    constructor(payload, headers, isMessageOut = true) {
        this.payload = payload;
        this.headers = headers;
        this.isMessageOut = isMessageOut
        this._messageTime = new Date().toLocaleTimeString('en-US', {hour12: false})
    }

    get messageTime() {
        return this._messageTime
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

    getHeaderValue(header) {
        return this.headers[header]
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
}

export default ChatMessage
