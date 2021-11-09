import UserDetailsHolder from "../util/UserDetailsHolder";
import EventDispatcher from "../util/EventDispatcher";
import ApplicationEvent, {ApplicationEventTypes} from "../model/ApplicationEvent";
import ApplicationConfig from "../util/ApplicationConfig";

const MAX_RETRY_CONNECT = 5;
const CONNECTION_TIMEOUT = 10000;
const WAITING_RETRY_CONNECT = 3000;

class SocketClient {

    constructor() {
        this.tryCount = 0;
    }

    initStompClient() {
        let accessToken = UserDetailsHolder.getAccessToken();

        let socket = new window.SockJS(`${ApplicationConfig.socketEndpoint}?access_token=${accessToken}`, []
            , {
                timeout: CONNECTION_TIMEOUT,
                sessionId: () => this.sessionId
            });
        this.stompClient = window.Stomp.over(socket);
        this.stompClient.debug = (msg) => {
            //console.info('stompClient : ', msg);
        };
    }

    send = (destination, {headers, payload}) => {
        if (!this.isConnected()) {
            throw new Error('the client is disconnected')
        }
        this.stompClient.send(destination, headers, payload);
    }

    subscribeUserTopic(topic, callback) {
        //this.stompClient.subscribe(`/user/${this.getUsername()}/queue/${topic}`, callback);
        this.stompClient.subscribe(`/queue/${topic}-user${this.sessionId}`, callback);
    }

    connect = () => {
        this.tryCount = 0;
        this.sessionId = UserDetailsHolder.getSessionId()
        this.tryConnect()
    }

    tryConnect = () => {
        window.log('SocketClient.tryConnect > ', this.tryCount, ' at : ', new Date())
        if (this.isConnected()) {
            return 0;
        }
        this.initStompClient();
        EventDispatcher.dispatchEvent(ApplicationEvent.buildEvent(ApplicationEventTypes.CONNECTING))
        this.stompClient.connect({},
            () => {
                this.tryCount = 0;
                EventDispatcher.dispatchEvent(ApplicationEvent.buildEvent(ApplicationEventTypes.SESSION_CONNECTED))
            },
            () => {
                if (this.tryCount++ <= MAX_RETRY_CONNECT) {
                    setTimeout(this.tryConnect, WAITING_RETRY_CONNECT)
                } else {
                    EventDispatcher.dispatchEvent(ApplicationEvent.buildEvent(ApplicationEventTypes.CONNECTION_REFUSED));
                }
            }
        );
    }

    disconnect = () => {
        if (this.isConnected()) {
            this.stompClient.disconnect(() => {
                EventDispatcher.dispatchEvent(ApplicationEvent.buildEvent(ApplicationEventTypes.SESSION_DISCONNECTED));
            })
        } else {
            this.tryCount = MAX_RETRY_CONNECT;
        }
    }

    isConnected = () => {
        return (this.stompClient && this.stompClient.connected)
    }
}

export default SocketClient;
