import {
    ApplicationEvents,
    DeliveryStatus,
    Errors,
    EventMessageTypes,
    MessageHeaders,
    MimeTypes,
    VoiceCallStates
} from "./model"
import {CustomEventDispatcher, FileUploader, Logger, MessageBuilder, XhrRequest} from "./util"
import MessageChanel from "./MessageChanel"
import SocketConnection from "./SocketConnection"
import ApplicationConfig from "./ApplicationConfig";
import WebRtcConnection from "./WebRtcConnection";

class MessageService {

    constructor(callback) {
        this.callback = callback
        this.messageBuilder = new MessageBuilder();
        CustomEventDispatcher.registerEventListener(ApplicationEvents.RECEIVED_MESSAGE, this.handleAppEvents)
        CustomEventDispatcher.registerEventListener(ApplicationEvents.MESSAGE_DELIVERY, this.handleAppEvents)
        CustomEventDispatcher.registerEventListener(ApplicationEvents.CONNECTION_STATE_CHANGE, this.handleAppEvents)

    }

    createMeeting = () => {
        return Promise.resolve({
            meetingId: '633a7675685d7b6a6d08fdbc',
            welcomeMessage: 'hello',
            agentNickname: 'agent',
            agentProfileImage: 'image'
        })
        /* return XhrRequest.POST("/conversation", [{user: 'test'}], {
             [MessageHeaders.CONTENT_TYPE]: MimeTypes.APPLICATION_JSON
         }).then(meetingInfo => {
             let {
                 conversationId: meetingId,
                 welcomeMessage,
                 agentNickname,
                 agentImage: agentProfileImage
             } = meetingInfo
             return {
                 meetingId,
                 welcomeMessage,
                 agentNickname,
                 agentProfileImage
             }
         })*/
    }

    getOnlineAgents = () => {
        return Promise.resolve([{agentNickname: 'test', agentProfileImage: 'image'}]) //XhrRequest.GET("/onlineAgents")
    }

    connect = () => {
        new SocketConnection().connect()
    }
    disconnect = () => {

    }

    buildEventMessage = (meetingId, eventType, payload) => {
        return this.messageBuilder.eventMessage(meetingId, eventType, payload)
    }
    buildTextMessage = (meetingId, text) => {
        return this.messageBuilder.instantMessage(meetingId, text)
    }
    buildFileMessage = (meetingId, file) => {
        return FileUploader.upload(file).then(fileInfo => {
            return this.messageBuilder.instantMessage(meetingId, null, fileInfo)
        })
    }
    sendMessage = (message) => {
        this.messageSender.send(message)
    }

    call = (meetingId) => {
        this.webRtcConnection = new WebRtcConnection(this, meetingId);
        this.webRtcConnection.connect().then(() => {
            this.handleAppEvents({
                type: ApplicationEvents.CALL_STATE_CHANGE,
                detail: {state: VoiceCallStates.CONNECTING}
            })
            this.buildEventMessage(meetingId, EventMessageTypes.WEBRTC_CONNECTION_REQUEST, {})
                .then(this.sendMessage)
            //this.webRtcConnection.sendOffer()
        })
    }

    //#-------------------- Handle Events --------------------#//
    handleAppEvents = ({type: eventType, detail}) => {
        if (eventType === ApplicationEvents.RECEIVED_MESSAGE) {
            let {message} = detail;
            if (message.isEventMessage()) {
                eventType = message.getEventType()
                if (this.webRtcConnection) {
                    this.webRtcConnection.handleEvents(eventType, detail)
                }
            } else {
                //this.onReceivedMessage(message)
            }
        } else if (eventType === ApplicationEvents.CONNECTION_STATE_CHANGE) {
            let {stompClient, connected, state} = detail
            if (stompClient && connected) {
                this.messageSender = new MessageChanel(stompClient)
            }
            detail = {connected, state}
        }
        if (eventType) {
            this.callback(eventType, detail)
        }
    }
    onReceivedMessage = (message) => {
        let payload = {
            [MessageHeaders.MESSAGE_ID]: message.headers[MessageHeaders.MESSAGE_ID],
            [MessageHeaders.DELIVERY_STATUS]: DeliveryStatus.CLIENT_DELIVERY
        }
        this.buildEventMessage(message.headers[MessageHeaders.CONVERSATION_ID], EventMessageTypes.MESSAGE_DELIVERY, payload).then(this.sendMessage)
    }

    static createInstance(options, callback) {
        ApplicationConfig.createInstance(options);
        return login().then(() => new MessageService(callback))
    }
}

function login() {
    let {serverUrl, accessToken} = ApplicationConfig.getConfig()
    return XhrRequest.GET(`${serverUrl}/me`, {"Authorization": `bearer ${accessToken}`})
        .catch(ex => {
            Logger.error({...Errors.NETWORK_CONNECTION_ERROR, detail: ex})
            throw Errors.NETWORK_CONNECTION_ERROR
        })
}


export default MessageService