import React, {useEffect, useState} from "react"
import {ChatFooterContainer, ChatHeaderContainer, ConversationScoreContainer, ConversionContainer} from "../components";
import {ChatService} from "../services";
import {EventTypes} from "../model";
import EventDispatcher from "../utils/EventDispatcher";
import VoiceCall from "../components/chat/VoiceCall";


function Chat() {
    let [incomingCall,setIncomingCall]=useState(false)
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
            setIncomingCall(true)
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
        <VoiceCall hidden={!incomingCall}/>

    </div>
}

export default Chat

