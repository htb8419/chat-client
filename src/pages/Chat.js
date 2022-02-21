import React, {useEffect, useState} from "react"
import {ChatFooterContainer, ChatHeaderContainer, ConversationScoreContainer, ConversionContainer} from "../components";
import {ChatService} from "../services";
import {EventTypes} from "../model";
import EventDispatcher from "../utils/EventDispatcher";
import VoiceCall from "../components/chat/VoiceCall";
import {notify} from "../utils";

function Chat() {
    let [visibleVoiceCall, setVisibleVoiceCall] = useState(false)

    useEffect(() => {
        console.log('['+new Date()+'] load Chat UI')
        window.chatService =  new ChatService()
        EventDispatcher.registerEventListener(EventTypes.START_VOICE_CALL, () => {
            setVisibleVoiceCall(true)
            window.chatService.buildAndSendEvent(EventTypes.WEBRTC_CONNECTION_REQUEST, {})
        })
        EventDispatcher.registerEventListener(EventTypes.END_VOICE_CALL, (detail) => {
            setVisibleVoiceCall(false)
        })
        EventDispatcher.registerEventListener(EventTypes.REJECT_VOICE_CALL, (detail) => {
            setVisibleVoiceCall(false)
        })
        return () => {
            if (window.chatService) {
                window.chatService.disconnect()
                window.chatService = null
            }
        }
    }, [])

    return <div className="container-fluid chat-container">
        <ConversationScoreContainer/>
        <ChatHeaderContainer/>
        <ConversionContainer/>
        <ChatFooterContainer/>
        <VoiceCall visibleVoiceCall={visibleVoiceCall} changeVisibleState={() => {
            setVisibleVoiceCall(false)
        }}/>
    </div>
}

export default Chat

