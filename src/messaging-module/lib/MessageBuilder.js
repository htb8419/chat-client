import {Message, MessageBodyAttributes, MessageHeaders, MessageTypes, MimeTypes} from "../model";
import ApplicationConfig from "../ApplicationConfig";

let sequenceNumber = 0

class MessageBuilder {

    instantMessage(meetingId, text, fileInfo) {
        let media = fileInfo ? [fileInfo] : []
        return this.buildMessage(meetingId, MessageTypes.IM, {text, media})
    }

    eventMessage(meetingId, eventType, payload) {
        payload[MessageBodyAttributes.EVENT_TYPE] = eventType
        return this.buildMessage(meetingId, MessageTypes.EVENT, payload)
    }

    buildMessage(meetingId, messageType, payload, headers = {}) {
        this.sessionId = ApplicationConfig.getConfig().getSessionId()
        const messageId = this.sessionId + "." + Date.now() + '.' + (++sequenceNumber)
        let messageHeaders = {
            [MessageHeaders.CONTENT_TYPE]: MimeTypes.APPLICATION_JSON,
            ...headers
        }
        let messagePayload = {
            [MessageBodyAttributes.ROOM_ID]: meetingId,
            [MessageBodyAttributes.MESSAGE_ID]: messageId,
            ...payload
        }
        return Promise.resolve(new Message(messageType, messagePayload, messageHeaders, true))
    }
}

export default MessageBuilder