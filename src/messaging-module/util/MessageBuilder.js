import {Message, MessageHeaders, MessageTypes} from "../model";
import ApplicationConfig from "../ApplicationConfig";

let sequenceNumber = 0

class MessageBuilder {

    static textMessage(meetingId, payload) {
        return MessageBuilder.buildMessage(meetingId, MessageTypes.TEXT, payload)
    }

    static eventMessage(meetingId, eventType, payload) {
        return MessageBuilder.buildMessage(meetingId, MessageTypes.EVENT, JSON.stringify(payload),
            {[MessageHeaders.EVENT_TYPE]: eventType})
    }

    static fileMessage(meetingId, fileInfo) {
        let {fileId, fileName, fileSize, fileMimeType}=fileInfo
        return MessageBuilder.buildMessage(meetingId, MessageTypes.FILE, fileId, {
            fileName,
            fileSize,
            fileMimeType
        })
    }

    static buildMessage(meetingId, messageType, payload, headers = {}) {
        let sessionId = ApplicationConfig.getConfig().getSessionId()
        const messageId = sessionId + "." + Date.now() + '.' + (++sequenceNumber)
        let messageHeaders = {
            [MessageHeaders.CONVERSATION_ID]: meetingId,
            [MessageHeaders.MESSAGE_TYPE]: messageType,
            [MessageHeaders.MESSAGE_ID]: messageId,
            ...headers
        }
        return Promise.resolve(new Message(payload, messageHeaders, true))
    }
}

export default MessageBuilder