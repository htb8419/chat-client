import {MessageTypes, MessageBodyAttributes} from "./Enums";

class Message {

    constructor(messageType, payload, headers, isMessageOut = true) {
        this.messageType = messageType
        this.payload = payload
        this.headers = headers
        this.isMessageOut = isMessageOut
        this._messageTime = new Date().toLocaleTimeString('en-US', {hour12: false})
    }

    getText() {
        return this.payload.text
    }

    getMedia() {
        return this.payload.media || []
    }

    get messageTime() {
        return this._messageTime
    }

    getMessageType() {
        return this.messageType
    }

    getEventType() {
        return this.payload[MessageBodyAttributes.EVENT_TYPE]
    }

    getRoomId() {
        return this.payload[MessageBodyAttributes.ROOM_ID]
    }

    getMessageId() {
        return this.payload[MessageBodyAttributes.MESSAGE_ID]
    }

    isEventMessage() {
        return this.getMessageType() === MessageTypes.EVENT
    }

    isInstantMessage() {
        return this.getMessageType() === MessageTypes.IM
    }
}

export default Message
