
import MessageSender from '../services/chat/MessageSender'
import EventDispatcher from "../utils/EventDispatcher";

import {ApplicationEventTypes, EventTypes} from "../model";


class ChatManager {

    _constructor() {


       // this.messagePublisher = new MessageSender(this.socketClient)

       // this.closedConversationFlag = false;
/*      EventDispatcher.registerEventListener(ApplicationEventTypes.SESSION_DISCONNECT, this.onSessionDisconnect)
        EventDispatcher.registerEventListener(ApplicationEventTypes.SESSION_CONNECTED, this.onSessionConnected)
        EventDispatcher.registerEventListener(ApplicationEventTypes.CONNECTION_REFUSED, this.onConnectionRefused)
        EventDispatcher.registerEventListener(EventTypes.CLOSE_CONVERSATION, this.onCloseConversation)
        */
    }


    onCloseConversation = () => {
        /*    this.closedConversationFlag = true
            this.messagePublisher.shutdown()
            this.conversationManager.closeConversation()
            this.socketClient.disconnect()*/
    }


    onSessionDisconnect = () => {
        /*   this.messagePublisher.disable()
           if (this.conversationManager.isOpenConversation()) {
               this.buildAndSendEvent(EventTypes.CLOSE_CONVERSATION, {})
                   .then(() => {
                       this.conversationManager.closeConversation()
                       this.socketClient.disconnect()
                   })
           } else {
               this.socketClient.disconnect()
           }*/

    }

    onConnectionRefused = () => {
        this.messagePublisher.disable()
    }

    serviceReady = () => {
        //return this.socketClient.isConnected() && !this.closedConversationFlag
    }
}

export default ChatManager;
