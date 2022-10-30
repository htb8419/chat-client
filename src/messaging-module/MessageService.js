import {CustomEventDispatcher, Logger, MessageBuilder, XhrRequest} from "./util"
import MessageSender from "./MessageSender"
import ConnectionManager from "./ConnectionManager"
import {ApplicationEvents, Errors, MessageDeliveryStatus, MessageHeaders, MimeTypes} from "./model"
import ApplicationConfig from "./ApplicationConfig";
import IncomingMessageHandler from "./IncomingMessageHandler";
import EventMessageTypes from "./model/EventMessageTypes";

class MessageService {

    constructor(callback) {
        this.callback = callback
        CustomEventDispatcher.registerEventListener(ApplicationEvents.RECEIVED_MESSAGE, this.handleAppEvents)
        CustomEventDispatcher.registerEventListener(ApplicationEvents.MESSAGE_DELIVERY, this.handleAppEvents)
        CustomEventDispatcher.registerEventListener(ApplicationEvents.CHANGE_CONNECTION_STATE, this.handleAppEvents)
    }

    createMeeting = () => {
        return XhrRequest.POST("/conversation", [{user: 'test'}], {
            [MessageHeaders.CONTENT_TYPE]: MimeTypes.APPLICATION_JSON
        }, false).then(meetingInfo => {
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
        })
    }

    getOnlineAgents = () => {
        return new Promise((resolve, reject) => {
            XhrRequest.GET("/onlineAgents").then(onlineAgents => {
                if (onlineAgents) {
                    resolve(onlineAgents)
                } else {
                    reject('no exists onlineAgents')
                }

            })
        });
    }
    uploadFile = (meetingId, file) => {
        if (!file) {
            throw new Error("selected file is undefined")
        }
        let data = new FormData()
        data.append('file', file)
        let {name: fileName, size: fileSize, type: fileMimeType} = file
        if (!fileMimeType || fileMimeType === '') {
            fileMimeType = "text/plain"
        }
        return XhrRequest.POST("/file", data).then(fileId => {
            let appConfig = ApplicationConfig.getConfig();
            return MessageBuilder.fileMessage(appConfig.getSessionId(), meetingId, fileId, fileName, fileSize, fileMimeType)
        })
    }
    connect = () => {
        new ConnectionManager().creatConnection()
    }
    disconnect = () => {

    }

    getMeetingId = () => {
    }

    buildEventMessage = (meetingId, eventType, payload) => {
        return MessageBuilder.eventMessage(ApplicationConfig.getConfig().getSessionId(), meetingId, eventType, payload)
    }
    buildTextMessage = (meetingId, text) => {
        return MessageBuilder.textMessage(ApplicationConfig.getConfig().getSessionId(), meetingId, text)
    }
    sendMessage = (message) => {
        this.messageSender.send(message)
    }

    handleAppEvents = ({type: eventType, detail}) => {
        if (eventType === ApplicationEvents.RECEIVED_MESSAGE) {
            let {message} = detail;
            this.onReceivedMessage(message)
            if (message.isEventMessage()) {
                eventType = message.getEventType()
            }
        } else if (eventType === ApplicationEvents.CHANGE_CONNECTION_STATE) {
            this.onChangeConnectionState(detail)
            let {stompClient, ...restProps} = detail
            detail = {
                ...restProps
            }
        }
        this.callback(eventType, detail)
    }

    onReceivedMessage = (message) => {
        if (message.isEventMessage()) {
            return
        }
        let payload = {
            [MessageHeaders.MESSAGE_ID]: message.headers[MessageHeaders.MESSAGE_ID],
            [MessageHeaders.DELIVERY_STATUS]: MessageDeliveryStatus.CLIENT_DELIVERY
        }
        this.buildEventMessage(message.headers[MessageHeaders.CONVERSATION_ID], EventMessageTypes.MESSAGE_DELIVERY, payload).then(this.sendMessage)
    }
    onChangeConnectionState = (detail) => {
        let {stompClient, connected} = detail
        if (stompClient && connected) {
            let {sessionId} = ApplicationConfig.getConfig();
            stompClient.subscribe(`/queue/event-user${sessionId}`, IncomingMessageHandler)
            stompClient.subscribe(`/queue/message-user${sessionId}`, IncomingMessageHandler)
            this.messageSender = new MessageSender(stompClient)
        }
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
        Logger.error({...Errors.NETWORK_ERROR, detail: ex})
        throw Errors.NETWORK_ERROR
    })
}


export default MessageService