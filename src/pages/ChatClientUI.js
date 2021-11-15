import React, {useEffect} from "react"
import ChatManager from "../messaging/ChatManager";

import {ChatHeaderContainer,ConversionContainer,ChatFooterContainer,EmojiContainer} from "../components";
import {ChatService} from "../services";


function ChatClientUI() {
    useEffect(() => {
        let chatService = new ChatService();
        window.chatService = chatService
    }, [])

    return <div className="container-fluid chat-container">
        <ChatHeaderContainer/>
        <ConversionContainer/>
        <ChatFooterContainer/>
        <EmojiContainer/>
    </div>
}

export default ChatClientUI

