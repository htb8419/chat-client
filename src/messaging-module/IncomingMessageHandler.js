import CustomEventDispatcher from "./util/CustomEventDispatcher";
import {Message,ApplicationEvents, MessageHeaders, MimeTypes} from "./model";

function IncomingMessageHandler(inputMessage) {
    inputMessage.ack()

    let payload = getMessagePayload(inputMessage)
    let message = new Message(payload, inputMessage.headers, false)
    CustomEventDispatcher.dispatchEvent(ApplicationEvents.RECEIVED_MESSAGE, {message})
}

const getMessagePayload = (message) => {
    let contentType = message.headers[MessageHeaders.CONTENT_TYPE];
    return (contentType === MimeTypes.APPLICATION_JSON) ? JSON.parse(message.body) : message.body;
}
export default IncomingMessageHandler