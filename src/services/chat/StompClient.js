import {EventTypes} from "../../model";

const MAX_RETRY_CONNECT = 5;
const CONNECTION_TIMEOUT = 10000;
const WAITING_RETRY_CONNECT = 3000;

const createSocket = (endpoint, accessToken, sessionId) => {
    return new window.SockJS(`${endpoint}?access_token=${accessToken}`, [], {
        timeout: CONNECTION_TIMEOUT,
        sessionId: () => sessionId
    });
}
const createStompClient = (endpoint, accessToken, sessionId, connectEventCallback, options) => {
    let stomp = window.Stomp.over(createSocket(endpoint, accessToken, sessionId));
    let tryCount = 0;
    const tryConnect = () => {
        window.log('SocketClient.tryConnect > ', tryCount, ' , @ ', new Date())
        connectEventCallback(EventTypes.CONNECTING)
        stomp.connect({}, () => {
                connectEventCallback(EventTypes.SESSION_CONNECTED)
            }, () => {
                if (tryCount++ <= MAX_RETRY_CONNECT) {
                    setTimeout(tryConnect, WAITING_RETRY_CONNECT)
                } else {
                    connectEventCallback(EventTypes.CONNECTION_REFUSED);
                }
            }
        );
    }
    tryConnect()
    return stomp
}
export default createStompClient;
