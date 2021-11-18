import {EventTypes,ConnectionStates} from "../../model";
import ApplicationConfig from "../../utils/ApplicationConfig";

const MAX_RETRY_CONNECT = 5;
const CONNECTION_TIMEOUT = 1000;
const WAITING_RETRY_CONNECT = 3000;

const createSocket = (endpoint, accessToken, sessionId) => {
    return new window.SockJS(`${endpoint}?access_token=${accessToken}`, [], {
        timeout: CONNECTION_TIMEOUT,
        sessionId: () => sessionId
    });
}
const createStompClient = async (accessToken, sessionId, eventCallback) => {

    let count = 0;
    const changeState = (connectionState) => {
        eventCallback(EventTypes.CHANGE_CONNECTION_STATE, {connectionState, tryCount: count + 1})
    }
    const createStompInstance = () => {
        return window.Stomp.over(createSocket(ApplicationConfig.socketEndpoint, accessToken, sessionId));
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
    const connectCallback = () => {
        changeState(ConnectionStates.CONNECTED)
    }
    const errorCallBack = () => {
        if (++count <= MAX_RETRY_CONNECT) {
            setTimeout(() => tryConnect(), WAITING_RETRY_CONNECT)
        } else {
            changeState(ConnectionStates.DISCONNECTED)
        }
    }

    return await new Promise(resolve => {
        tryConnect(resolve)
    })
}
export default createStompClient;
