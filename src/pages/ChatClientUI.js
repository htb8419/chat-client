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
    useEffect(() => {
        window.chatService =new ChatService()
        EventDispatcher.registerEventListener(EventTypes.CLOSE_APP,()=>{
            if(window.chatService) {
                window.chatService.disconnect()
                window.parent.postMessage({eventType: 'chatWidget_closeWindow'}, '*')
            }
        })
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

