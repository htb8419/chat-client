import React, {useEffect, useState} from "react"
import {ChatFooterContainer, ChatHeaderContainer, ConversationScoreContainer, ConversionContainer} from "../components";
import {ChatService} from "../services";
import {EventTypes} from "../model";
import EventDispatcher from "../utils/EventDispatcher";
import VoiceCall from "../components/chat/VoiceCall";

function Chat() {
    let [visibleVoiceCall, setVisibleVoiceCall] = useState(false)

    useEffect(() => {
        window.chatService =  new ChatService()
        window.chatService.onChangePeerPresenceStatus({presenceStatus:'BUSY'})
        EventDispatcher.registerEventListener(EventTypes.START_VOICE_CALL, () => {
            setVisibleVoiceCall(true)
            window.chatService.buildAndSendEvent(EventTypes.WEBRTC_CONNECTION_REQUEST, {})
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

