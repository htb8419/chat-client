const CHAT_SERVER_URL = `http://127.0.0.1:9000`;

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
        return `${CHAT_SERVER_URL}/file`
    }

}
