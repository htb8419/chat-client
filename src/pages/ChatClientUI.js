import React from "react"
import ChatHeader from "../components/chat/ChatHeader";
import ChatConversation from "../components/chat/ChatConversation";
import ChatFooter from "../components/chat/ChatFooter";

function ChatClientUI() {

    return <div className="container-fluid chat-container">
        <ChatHeader/>
        <ChatConversation/>
        <ChatFooter/>
    </div>
}

export default ChatClientUI

