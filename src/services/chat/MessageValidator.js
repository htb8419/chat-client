import MessageTypes from "../../model/MessageTypes";
import EventTypes from "../../model/EventTypes";
import {notify} from "../../utils";
import I18nMessages from "../../utils/I18nMessages";
import {NotificationTypes} from "../../utils/notify";
import ApplicationConfig from "../../utils/ApplicationConfig";


class MessageValidator {

    static validate(message) {
        if (!MessageValidator.isValid(message)) {
            console.error("the message is invalid >> ", message)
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

                if (fileSize > ApplicationConfig.MAX_FILE_SIZE) {
                    notify(I18nMessages.Error.maximumFileSizeViolation, NotificationTypes.warn)
                    console.error('large file size >> ', fileSize)
                    return;
                }
                if (!(fileName && fileSize && fileMimeType)) {
                    return false
                }
            } else {
                if (payload.length > ApplicationConfig.MAX_TEXT_MESSAGE_LENGTH) {
                    notify(I18nMessages.Error.maximumMessageLenghtViolation, NotificationTypes.warn)
                    return false
                }
            }
        }
        return true;
    }
}

export default MessageValidator
