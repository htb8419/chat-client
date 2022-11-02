import {ApplicationEvents, ConnectionStates} from './model'
import {CustomEventDispatcher, Logger} from "./util";
import ApplicationConfig from "./ApplicationConfig";

const MAX_RETRY_CONNECT = 5;
const CONNECTION_TIMEOUT = 3000;
const WAITING_RETRY_CONNECT = 3000;

class SocketConnection {

    connect() {
        this.tryCount = 0
        this.stompClient = null
        this.tryConnect()
    }

    tryConnect = () => {
        this.onConnectionStateChange(ConnectionStates.CONNECTING)
        this.stompClient = this.createStompClient();
        this.stompClient.debug = Logger.debug.bind(null, '#stompClient :')
        this.stompClient.connect({}, this.connectSuccess, this.connectFailed)
    }
    connectSuccess = () => {
        this.onConnectionStateChange(ConnectionStates.CONNECTED)
    }
    connectFailed = () => {
        if (++this.tryCount <= MAX_RETRY_CONNECT) {
            setTimeout(() => this.tryConnect(), WAITING_RETRY_CONNECT)
        } else {
            this.onConnectionStateChange(ConnectionStates.DISCONNECTED)
        }
    }
    onConnectionStateChange = (connectionState) => {
        if (ConnectionStates.CONNECTED===connectionState && this.stompClient && !this.stompClient.connected){
            Logger.error('invalid stomp connection state')
            //Todo Throw Error
        }else {
            CustomEventDispatcher.dispatchEvent(ApplicationEvents.CONNECTION_STATE_CHANGE, {
                stompClient: this.stompClient,
                connected: ConnectionStates.CONNECTED===connectionState,
                state: connectionState
            })
        }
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

/*function _createStompClient(sessionId, eventCallback) {
      return await new Promise(resolve => {
          setTimeout(() => tryConnect(resolve), 1000)
      })
}*/

export default SocketConnection