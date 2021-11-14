import React, {useEffect} from "react"
import ChatHeaderContainer from "../components/chat/header/ChatHeaderContainer";
import ChatFooterContainer from "../components/chat/footer/ChatFooterContainer";
import ChatManager from "../messaging/ChatManager";
import ConversionContainer from "../components/chat/conversation/ConversionContainer";
import EmojiContainer from "../components/chat/emoji/EmojiContainer";

function ChatClientUI() {
    useEffect(() => {
        let chatManager = new ChatManager();
        window.chatManager = chatManager
        chatManager.connect()
    }, [])

    return <div className="container-fluid chat-container">
        <ChatHeaderContainer/>
        <ConversionContainer/>
        <ChatFooterContainer/>
        <EmojiContainer/>
    </div>
}

export default ChatClientUI

