import {ConnectionStates, EventTypes} from "../../model";
import ApplicationConfig from "../../utils/ApplicationConfig";
import UserDetailsHolder from "../../utils/UserDetailsHolder";

const MAX_RETRY_CONNECT = 1;
const CONNECTION_TIMEOUT = 1000;
const WAITING_RETRY_CONNECT = 1000;

const createSocket = (endpoint, sessionId) => {
    let accessToken = UserDetailsHolder.getAccessToken()
    return new window.SockJS(`${endpoint}?access_token=${accessToken}`, [], {
        transports:["websocket","xhr-polling"],
        timeout: CONNECTION_TIMEOUT,
        sessionId: () => sessionId
    });
}
async function createStompClient(accessToken, sessionId, eventCallback) {

    let count = 0;
    const changeState = (connectionState) => {
        eventCallback(EventTypes.CHANGE_CONNECTION_STATE, {connectionState, tryCount: count + 1})
    }
    const createStompInstance = () => {
        return window.Stomp.over(createSocket(ApplicationConfig.socketEndpoint,sessionId));
    }
    const tryConnect = (resolve) => {
        window.log('SocketClient.tryConnect >> ', count, 'MAX_RETRY ', MAX_RETRY_CONNECT, ' , @ ', new Date())
        changeState(ConnectionStates.CONNECTING)
        let stomp = createStompInstance();
        stomp.connect({}, () => {
            changeState(ConnectionStates.CONNECTED)
            stomp.debug = (msg) => {
                console.debug('stompClient : ', msg);
            }
            resolve(stomp)
        }, () => {
            if (++count <= MAX_RETRY_CONNECT) {
                setTimeout(() => tryConnect(resolve), WAITING_RETRY_CONNECT)
            } else {
                changeState(ConnectionStates.DISCONNECTED)
            }
        })
    }
    return await new Promise(resolve => {
        setTimeout(()=>tryConnect(resolve),2000)
    })
}
export default createStompClient;
