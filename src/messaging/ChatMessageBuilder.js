import UserDetailsHolder from "../util/UserDetailsHolder";
import {ChatMessage, MessageHeaders} from "../model";
import MessageTypes from "../model/MessageTypes";
import EventTypes from "../model/EventTypes";

class ChatMessageBuilder {

    constructor() {
        this.seq = 0
        this.username = UserDetailsHolder.getUsername()
    }

    generateMessageId = () => {
        return this.username + "#" + Date.now() + (++this.seq)
    }

    buildMessage = (messageType, payload) => {
        if (!MessageTypes.hasOwnProperty(messageType) || MessageTypes.EVENT === messageType) {
            throw new Error('invalid messageType arg')
        }
        const messageId = this.generateMessageId()

        return new Promise((resolve) => {

            let headers = {
                [MessageHeaders.MESSAGE_TYPE]: messageType,
                [MessageHeaders.MESSAGE_ID]: messageId
            }
            let message
            if (messageType === MessageTypes.FILE) {
                let {fileId, ...restFileInfo} = payload;
                message = new ChatMessage(fileId, {
                    ...restFileInfo,
                    ...headers
                },true)
            } else {
                message = new ChatMessage(payload, headers,true)
            }

            resolve(message)
        })
    }

    buildEvent(eventType, payload, headers) {
        if (!EventTypes.hasOwnProperty(eventType)) {
            throw new Error('invalid eventType')
        }
        return new Promise((resolve) => {
            let messageHeaders = {
                ...headers,
                [MessageHeaders.EVENT_TYPE]: eventType,
                [MessageHeaders.MESSAGE_TYPE]: MessageTypes.EVENT
            };
            let eventMessage = new ChatMessage(JSON.stringify(payload), messageHeaders)
            resolve(eventMessage)
        });

    }
}

export default ChatMessageBuilder
