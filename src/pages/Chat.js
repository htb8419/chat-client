import React, {useEffect} from "react"
import {ChatFooterContainer, ChatHeaderContainer, ConversationScoreContainer, ConversionContainer} from "../components";
import ChatApplication  from '../components/chat/ChatApplication'

function Chat() {
    useEffect(() => {
        window.chatApplication = new ChatApplication();
        window.chatApplication.initial()
        return () => {
            //chatApplication.
           /* if (window.messageService) {
                window.messageService.disconnect()
                window.messageService = null
            }*/
        }
    }, [])
    return <div className="container-fluid chat-container">
        <ConversationScoreContainer/>
        <ChatHeaderContainer/>
        <ConversionContainer/>
        <ChatFooterContainer/>
    </div>
}

export default Chat

