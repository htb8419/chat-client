const CHAT_SERVER_URL = `http://192.168.103.34:9000`;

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
