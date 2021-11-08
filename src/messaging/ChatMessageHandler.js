import ApplicationEvent from '../model/ApplicationEvent'
import ChatApplicationEvents from '../model/EventTypes'
import EventDispatcher from "../util/EventDispatcher";
import ChatMessage from "../model/ChatMessage";
import MessageHeaders from "../model/MessageHeaders";
import {decryptMessage} from "../util/Crypto";
import MimeTypes from "../model/MimeTypes";
import ChatService from "../services/ChatService";

function handleMessage(message) {
    //message.ack();
    let eventType = getEventType(message)
    let payload = getMessagePayload(message);

    let chatMessage = new ChatMessage(payload, message.headers);
    ChatService.receivedMessage(eventType,chatMessage)
    //let applicationEvent = ApplicationEvent.buildEvent(eventType, chatMessage);
    //EventDispatcher.dispatchEvent(applicationEvent);
}

function getEventType(message) {
    let eventType = message.headers[MessageHeaders.EVENT_TYPE];
    return eventType ? eventType : ChatApplicationEvents.MESSAGE_RECEIVED;
}

function getMessagePayload(message) {
    let eventType = getEventType(message);
    let conversationId = message.headers[MessageHeaders.CONVERSATION_ID];
    let contentType = message.headers[MessageHeaders.CONTENT_TYPE];

    let payload = (contentType === MimeTypes.APPLICATION_JSON) ? JSON.parse(message.body) : message.body;

    if (conversationId && ChatApplicationEvents.MESSAGE_RECEIVED === eventType) {
        payload = decryptReceivedMessage(payload, conversationId)
    }
    return payload;
}

function decryptReceivedMessage(payload, conversationId) {
    let conv = sessionStorage.getItem("conversationInfo");
    let conversationInfo = JSON.parse(conv);
    if (conversationInfo.conversationId !== conversationId) {
        throw new Error('conversationId [' + conversationId + ']is invalid');
    }
    return decryptMessage(payload, conversationId);
}

export default handleMessage
