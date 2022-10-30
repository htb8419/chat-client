import {Message, MessageHeaders, MessageTypes} from "../model";

let sequenceNumber = 0

class MessageBuilder {

    static textMessage(sid, conversationId, payload) {
        return MessageBuilder.buildMessage(sid, conversationId, MessageTypes.TEXT, payload)
    }

    static eventMessage(sid, conversationId, eventType, payload) {
        return MessageBuilder.buildMessage(sid, conversationId, MessageTypes.EVENT, JSON.stringify(payload),
            {[MessageHeaders.EVENT_TYPE]: eventType})
    }

    static fileMessage(sid, conversationId, fileId, fileName, fileSize, fileMimeType) {
        return MessageBuilder.buildMessage(sid, conversationId, MessageTypes.FILE, fileId, {
            fileName,
            fileSize,
            fileMimeType
        })
    }

    static buildMessage(sid, conversationId, messageType, payload, headers = {}) {
        const messageId = sid + "." + Date.now() + '.' + (++sequenceNumber)
        let messageHeaders = {
            [MessageHeaders.CONVERSATION_ID]: conversationId,
            [MessageHeaders.MESSAGE_TYPE]: messageType,
            [MessageHeaders.MESSAGE_ID]: messageId,
            ...headers
        }
        return Promise.resolve(new Message(payload, messageHeaders, true))
    }
}

export default MessageBuilder