import React, {useEffect} from "react"
import {ChatFooterContainer,
    ChatHeaderContainer,
    ConversionContainer,
    EmojiContainer,
    ConversationScoreContainer} from "../components";
import {ChatService} from "../services";

import {EventTypes} from "../model";
import EventDispatcher from "../utils/EventDispatcher";


function ChatClientUI() {
    EventDispatcher.registerEventListener(EventTypes.CLOSE_APP,()=>{
        window.chatService.disconnect()
        window.parent.postMessage({eventType: 'chatWidget_closeWindow'}, '*');
    })
    useEffect(() => {
        window.chatService =new ChatService()

    }, [])

    return <div className="container-fluid chat-container">
        <ConversationScoreContainer/>
        <ChatHeaderContainer/>
        <ConversionContainer/>
        <ChatFooterContainer/>
        <EmojiContainer/>

    </div>
}

export default ChatClientUI

