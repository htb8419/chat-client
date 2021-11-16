import MessageTypes from "../../model/MessageTypes";
import EventTypes from "../../model/EventTypes";


class MessageValidator {

    static validate(message) {
        if (!MessageValidator.isValid(message)) {
            console.error("the message is invalid >> ",message)
            throw new Error('invalid message schema')
        }
    }

    static isValid(message) {
        const {headers, payload} = message;
        if (!(headers && payload)) {
            return false;
        }
        const {conversationId, messageType} = headers;
        if (!(conversationId && messageType)) {
            return false;
        }
        if (!MessageTypes.hasOwnProperty(messageType)) {
            return false
        }

        if (MessageTypes.EVENT === messageType) {
            const {eventType} = headers;
            if (!eventType || !EventTypes.hasOwnProperty(eventType)) {
                return false
            }
        } else {
            const {messageId} = headers
            if (!messageId) {
                return false
            }
            if (MessageTypes.FILE === messageType) {
                const {fileName, fileSize, fileMimeType} = headers
                if (!(fileName && fileSize && fileMimeType)) {
                    return false
                }
            }
        }
        return true;
    }
}

export default MessageValidator
