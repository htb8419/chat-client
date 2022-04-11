import MessageTypes from "../../model/MessageTypes";
import {ChatMessage, MessageHeaders} from "../../model";

let sequenceNumber = 0
const buildMessage = (username, conversationId, messageType, payload, headers = {}) => {
    if (!MessageTypes.hasOwnProperty(messageType)) {
        throw new Error('invalid messageType arg [' + messageType + ']')
    }
    const messageId = username + "#" + Date.now() + '.' + (++sequenceNumber)

    return new Promise((resolve) => {
        let messageHeaders = {
            ...headers,
            [MessageHeaders.CONVERSATION_ID]: conversationId,
            [MessageHeaders.MESSAGE_TYPE]: messageType,
            [MessageHeaders.MESSAGE_ID]: messageId
        }
        let messagePayload;
        if (messageType === MessageTypes.FILE) {
            let {fileId, ...restFileInfo} = payload;
            messagePayload = fileId
            messageHeaders = {
                ...restFileInfo,
                ...messageHeaders
            }
        } else if (messageType === MessageTypes.EVENT) {
            messagePayload = JSON.stringify(payload)
        } else {
            messagePayload = payload
        }
        resolve(new ChatMessage(messagePayload, messageHeaders, true))
    })
}

export default buildMessage
