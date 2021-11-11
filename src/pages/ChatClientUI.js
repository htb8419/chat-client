import React from "react"
import ChatHeaderContainer from "../components/chat/header/ChatHeaderContainer";
import ChatConversation from "../components/chat/ChatConversation";
import ChatFooterContainer from "../components/chat/footer/ChatFooterContainer";
import EmojiContainer from "../components/chat/emoji/EmojiContainer";

function ChatClientUI() {

    return <div className="container-fluid chat-container">
        <ChatHeaderContainer/>
        <ChatConversation/>
        <ChatFooterContainer/>
        <EmojiContainer/>
    </div>
}

export default ChatClientUI

