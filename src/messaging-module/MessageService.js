import {CustomEventDispatcher, Logger, MessageBuilder, MessageUtil, XhrRequest} from "./util"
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
        return new Promise((resolve, reject) => {
            XhrRequest.POST("/conversation", [{user: 'test'}], {
                [MessageHeaders.CONTENT_TYPE]: MimeTypes.APPLICATION_JSON
            }).then(conversationInfo => {
                let {
                    conversationId: meetingId,
                    welcomeMessage,
                    agentNickname,
                    agentImage: agentProfileImage
                } = conversationInfo
                resolve({
                    meetingId,
                    welcomeMessage,
                    agentNickname,
                    agentProfileImage
                })
            })
        }).catch(ex => Logger.info('error >> ', ex))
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
    return new Promise((resolve, reject) => {
        XhrRequest.GET(`${serverUrl}/me`, {"Authorization": `bearer ${accessToken}`}, false)
            .then(response => {
                response ? resolve(response) : reject(Errors.INVALID_ACCESS_TOKEN)
            }).catch(ex => {
            Logger.error({...Errors.NETWORK_ERROR, detail: ex})
            reject(Errors.NETWORK_ERROR)
        })
    })
}


export default MessageService