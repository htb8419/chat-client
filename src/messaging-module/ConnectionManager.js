import {ApplicationEvents, ConnectionStates} from './model'
import {CustomEventDispatcher, Logger} from "./util";
import ApplicationConfig from "./ApplicationConfig";

const MAX_RETRY_CONNECT = 5;
const CONNECTION_TIMEOUT = 3000;
const WAITING_RETRY_CONNECT = 3000;

class ConnectionManager {

    constructor() {
        this.tryCount = 0
        this.stompClient = null
    }

    creatConnection() {
        this.tryCount = 0
        this.stompClient = null
        this.tryConnect()
    }

    tryConnect = () => {
        this.changeConnectionState(ConnectionStates.CONNECTING)
        this.stompClient = this.createStompClient();
        //this.stompClient.debug = Logger.debug.bind(null, '#stompClient :')
        this.stompClient.connect({}, this.connectSuccess, this.connectFailed)
    }

    connectSuccess = () => {
        this.changeConnectionState(ConnectionStates.CONNECTED)
    }
    connectFailed = () => {
        if (++this.tryCount <= MAX_RETRY_CONNECT) {
            setTimeout(() => this.tryConnect(), WAITING_RETRY_CONNECT)
        } else {
            this.changeConnectionState(ConnectionStates.DISCONNECTED)
        }
    }
    changeConnectionState = (connectionState) => {
        CustomEventDispatcher.dispatchEvent(ApplicationEvents.CHANGE_CONNECTION_STATE, {
            stompClient: this.stompClient,
            connected: ConnectionStates.CONNECTED === connectionState,
            state: connectionState
        })
    }
    createStompClient = () => {
        let {serverUrl, accessToken, sessionId} = ApplicationConfig.getConfig();
        let ws = new window.SockJS(`${serverUrl}/websocket?access_token=${accessToken}`, [], {
            transports: ["websocket"],
            timeout: CONNECTION_TIMEOUT,
            sessionId: () => sessionId
        });
        return window.Stomp.over(ws);
    }
}

function __createStompClient(sessionId, eventCallback) {


    /*  return await new Promise(resolve => {
          setTimeout(() => tryConnect(resolve), 1000)
      })*/
}


export default ConnectionManager