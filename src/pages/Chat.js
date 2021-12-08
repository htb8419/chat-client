import React, {useEffect, useState} from "react"
import {ChatFooterContainer, ChatHeaderContainer, ConversationScoreContainer, ConversionContainer} from "../components";
import {ChatService} from "../services";
import {EventTypes} from "../model";
import EventDispatcher from "../utils/EventDispatcher";
import VoiceCall from "../components/chat/VoiceCall";


function Chat() {
    let [visibleVoiceCall,setVisibleVoiceCall]=useState(false)
    useEffect(() => {
        let chatService = new ChatService()
        window.chatService = chatService
        EventDispatcher.registerEventListener(EventTypes.CLOSE_APP, () => {
            if (window.chatService) {
                window.chatService.disconnect()
                window.parent.postMessage({eventType: 'chatWidget_closeWindow'}, '*')
            }
        })
        EventDispatcher.registerEventListener(EventTypes.WEBRTC_CONNECTION_REQUEST, () => {
            setVisibleVoiceCall(true)
        })
        return () => {
            if (chatService) {
                chatService.disconnect()
            }
        }
    }, [])

    return <div className="container-fluid chat-container">
        <ConversationScoreContainer/>
        <ChatHeaderContainer/>
        <ConversionContainer/>
        <ChatFooterContainer/>
        {visibleVoiceCall &&  <VoiceCall changeVisibleState={()=>{setVisibleVoiceCall(false)}} />}

    </div>
}

export default Chat

