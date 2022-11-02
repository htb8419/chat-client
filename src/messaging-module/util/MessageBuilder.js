import {Message, MessageHeaders, MessageTypes,MimeTypes} from "../model";
import ApplicationConfig from "../ApplicationConfig";

const messageVersion='V1'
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

        if(messageVersion==='V1'){
            return MessageBuilder.buildMessageV1(meetingId,messageType,payload,headers)
        }
          return MessageBuilder.buildMessageV2(meetingId,messageType,payload,headers)
    }

    static buildMessageV1(meetingId, messageType, payload, headers = {}){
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
    static buildMessageV2(meetingId, messageType, payload, headers = {}){
        this.sessionId = ApplicationConfig.getConfig().getSessionId()
        const messageId = this.sessionId + "." + Date.now() + '.' + (++sequenceNumber)
        let messageHeaders = {
            [MessageHeaders.CONTENT_TYPE]: MimeTypes.APPLICATION_JSON,
            ...headers
        }
        let messagePayload={
            messageId,
            room:meetingId,
            media:[]
        }
        if(MessageTypes.TEXT===messageType){
            messagePayload['text']=payload
        }else {
            //Todo convert blob to base64
        }
        return Promise.resolve(new Message(JSON.stringify(messagePayload), messageHeaders, true))
    }
}

export default MessageBuilder