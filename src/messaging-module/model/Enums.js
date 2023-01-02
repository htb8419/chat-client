
const MessageTypes = {
    IM: 'IM',
    EVENT: 'EVENT'
}
const MimeTypes = {
    TEXT_PLAIN: 'text/plain;charset=UTF-8',
    APPLICATION_JSON: 'application/json'
}

const DeliveryStatus = {
    SERVER_DELIVERY: 'SERVER_DELIVERY',
    CLIENT_DELIVERY: 'CLIENT_DELIVERY'
}
const ConnectionStates = {
    CONNECTING: 'CONNECTING',
    CONNECTED: 'CONNECTED',
    DISCONNECTED: 'DISCONNECTED'
}
const MessageBodyAttributes={
    TEXT:'text',
    MEDIA:'media',
    EVENT_TYPE: 'type',
    ROOM_ID: 'room',
    MESSAGE_TYPE: 'messageType',
    MESSAGE_ID: 'clientMessageId',
    FILE_NAME: 'fileName',
    FILE_SIZE: 'fileSize',
    FILE_MIME_TYPE: 'fileMimType'
}
const MessageHeaders = {
    MESSAGE_SEQ: 'messageSeq',
    MESSAGE_SENT_TIME: 'sent',
    CONTENT_TYPE: 'content-type'
}
const UserPresenceState = {
    ONLINE: 'ONLINE',
    BUSY: 'BUSY',
    TYPING: 'TYPING',
}
const ApplicationEvents = {
    CONNECTION_STATE_CHANGE: 'CONNECTION_STATE_CHANGE',
    RECEIVED_MESSAGE: 'RECEIVED_MESSAGE',
    MESSAGE_DELIVERY: 'MESSAGE_DELIVERY',
    TYPING_STATE: "TYPING_STATE",
    CALL_STATE_CHANGE: "CALL_STATE_CHANGE"
}
const EventMessageTypes = {
    MESSAGE_DELIVERY: 'MESSAGE_DELIVERY',
    OPEN_CONVERSATION: 'OPEN_CONVERSATION',
    CLOSE_CONVERSATION: 'CLOSE_CONVERSATION',
    UPDATE_AGENT_PROFILE: 'UPDATE_AGENT_PROFILE',
    AGENT_USER_INFO: 'AGENT_USER_INFO',
    WEBRTC_OFFER: 'WEBRTC_OFFER',
    WEBRTC_ANSWER: 'WEBRTC_ANSWER',
    WEBRTC_CANDIDATE: 'WEBRTC_CANDIDATE',
    WEBRTC_CONNECTION_REQUEST: 'WEBRTC_CONNECTION_REQUEST',
    WEBRTC_CONNECTION_RESPONSE: 'WEBRTC_CONNECTION_RESPONSE',
    WEBRTC_CONNECTION_CANCEL: 'WEBRTC_CONNECTION_CANCEL',
    WEBRTC_END_CALL: 'WEBRTC_END_CALL',
    CHANGE_PRESENCE_STATUS: 'CHANGE_PRESENCE_STATUS',
    TYPING_STATE: 'TYPING_STATE',
}
const VoiceCallStates = {
    CONNECTING: 'CONNECTING',
    CONNECTED: 'CONNECTED',
    DISCONNECTED: 'DISCONNECTED'
}

export {
    MessageTypes,
    MimeTypes,
    DeliveryStatus,
    ConnectionStates,
    EventMessageTypes,
    MessageBodyAttributes,
    MessageHeaders,
    UserPresenceState,
    ApplicationEvents,
    VoiceCallStates
}