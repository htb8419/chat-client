class ChatManager {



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
