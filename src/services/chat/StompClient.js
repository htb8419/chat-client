import {EventTypes} from "../../model";
import ConnectionStates from "../../model/ConnectionStates";

const MAX_RETRY_CONNECT = 5;
const CONNECTION_TIMEOUT = 1000;
const WAITING_RETRY_CONNECT = 3000;

const createSocket = (endpoint, accessToken, sessionId) => {
    return new window.SockJS(`${endpoint}?access_token=${accessToken}`, [], {
        timeout: CONNECTION_TIMEOUT,
        sessionId: () => sessionId
    });
}
const createStompClient = (endpoint, accessToken, sessionId, eventCallback, options) => {

    let stomp;
    let count = 0;
    const changeState = (connectionState) => {
        eventCallback(EventTypes.CHANGE_CONNECTION_STATE, {connectionState,tryCount:count+1})
    }
    const createStompInstance = () => {
        return window.Stomp.over(createSocket(endpoint, accessToken, sessionId));
    }
    const tryConnect = () => {
        window.log('SocketClient.tryConnect >> ', count, 'MAX_RETRY ', MAX_RETRY_CONNECT, ' , @ ', new Date())
        changeState(ConnectionStates.CONNECTING)
        stomp=createStompInstance();
        stomp.connect({}, connectCallback, errorCallBack)
    }
    const connectCallback = () => {
        changeState(ConnectionStates.CONNECTED)
    }
    const errorCallBack = () => {
        if (++count <= MAX_RETRY_CONNECT) {
            setTimeout(tryConnect, WAITING_RETRY_CONNECT)
        } else {
            changeState(ConnectionStates.DISCONNECTED)
        }
    }

    tryConnect()
    return stomp
}
export default createStompClient;
