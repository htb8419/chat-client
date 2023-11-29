const CHAT_SERVER_URL = process.env.REACT_APP_CHAT_SERVER;

export default class ApplicationConfig {

    static get serverUrl() {
        return CHAT_SERVER_URL
    }

    static get socketEndpoint() {
        return `${CHAT_SERVER_URL}/websocket`
    }

    static get conversationEndpoint() {
        return `${CHAT_SERVER_URL}/conversation`
    }

    static get fileEndpoint() {
        return `${CHAT_SERVER_URL}/fs/file`
    }

    static VOICE_CALL_WAITING = 10000
    static MAX_FILE_SIZE = 10 * 1024 * 1024
    static MAX_TEXT_MESSAGE_LENGTH = 255

}
