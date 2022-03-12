import React, {useEffect} from "react"
import {ChatFooterContainer, ChatHeaderContainer, ConversationScoreContainer, ConversionContainer} from "../components";
import {ChatService} from "../services";
import VoiceCallContainer from "../components/chat/VoiceCallContainer";

function Chat() {


    useEffect(() => {
        console.log('[' + new Date() + '] load Chat UI')
        window.chatService = new ChatService()
        return () => {
            if (window.chatService) {
                window.chatService.disconnect()
                window.chatService = null
            }
        }
    }, [])

    return <div className="container-fluid chat-container">
        <VoiceCallContainer/>
        <ConversationScoreContainer/>
        <ChatHeaderContainer/>
        <ConversionContainer/>
        <ChatFooterContainer/>
    </div>
}

export default Chat

