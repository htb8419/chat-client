class ApplicationEvent {
    static buildEvent(event, detail) {
        //todo check event value
        return new CustomEvent(event, {detail});
    }
}

const ApplicationEventTypes = {
    SESSION_CONNECT: 'SESSION_CONNECT',
    CONNECTING: 'CONNECTING',
    SESSION_DISCONNECT: 'SESSION_DISCONNECT',
    SESSION_CONNECTED: 'SESSION_CONNECTED',
    SESSION_DISCONNECTED: 'SESSION_DISCONNECTED',
    CONNECTION_REFUSED: 'CONNECTION_REFUSED',
    SERVER_EXCEPTION: 'SERVER_EXCEPTION',
    NO_ONLINE_AGENT: 'NO_ONLINE_AGENT',
}

export {ApplicationEventTypes};
export default ApplicationEvent;
