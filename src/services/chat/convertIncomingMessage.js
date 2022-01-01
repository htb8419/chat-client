import {EventTypes, MessageHeaders} from "../../model";
import MimeTypes from "../../model/MimeTypes";
import {decryptMessage} from "../../utils/Crypto";
import ChatMessage from "../../model/ChatMessage";

function convertIncomingMessage(message) {

    let eventType = message.headers[MessageHeaders.EVENT_TYPE]
    if (!eventType) {
        eventType = EventTypes.MESSAGE_RECEIVED
        message.headers[MessageHeaders.EVENT_TYPE] = eventType
    }
    const getMessagePayload = (message) => {
        let contentType = message.headers[MessageHeaders.CONTENT_TYPE];
        return  (contentType === MimeTypes.APPLICATION_JSON) ? JSON.parse(message.body) : message.body;
    }
    let payload = getMessagePayload(message)
    return new ChatMessage(payload, message.headers, false)
}

export default convertIncomingMessage
