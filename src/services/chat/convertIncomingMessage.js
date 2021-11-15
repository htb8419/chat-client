import {MessageHeaders} from "../../model";
import ChatApplicationEvents from "../../model/EventTypes";
import MimeTypes from "../../model/MimeTypes";
import {decryptMessage} from "../../utils/Crypto";
import ChatMessage from "../../model/ChatMessage";

function convertIncomingMessage(message) {

    let eventType = message.headers[MessageHeaders.EVENT_TYPE] || ChatApplicationEvents.MESSAGE_RECEIVED
    let conversationId = message.headers[MessageHeaders.CONVERSATION_ID];
    const getMessagePayload = (message) => {
        let contentType = message.headers[MessageHeaders.CONTENT_TYPE];
        let payload = (contentType === MimeTypes.APPLICATION_JSON) ? JSON.parse(message.body) : message.body;
        return (ChatApplicationEvents.MESSAGE_RECEIVED === eventType) ?
            decryptMessage(payload, conversationId) : payload
    }
    let payload = getMessagePayload(message)
    return new ChatMessage(payload, message.headers, false)
}

export default convertIncomingMessage
