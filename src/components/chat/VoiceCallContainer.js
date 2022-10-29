import React, {memo, useEffect, useState} from "react"
import {useSharedState} from "../../states/sharedState";
import SubjectTypes from "../../model/SubjectTypes";
import VoiceCallState, {CallStateCodes} from "../../model/VoiceCallState";
//import WebRtcAudioService from "../../services/chat/WebRtcAudioService";
import I18nMessages from "../../utils/I18nMessages";
import ApplicationConfig from "../../utils/ApplicationConfig";

let audio;

function playWaitingCallAudio(playAudio) {
    console.log('waiting Audio >> ', playAudio)
    if (!audio) {
        audio = document.getElementById('waiting-ringtone');
    }
    if (playAudio) {
        audio.currentTime = 0;
        audio.play()
    } else {
        audio.pause();
        audio.currentTime = 0;
    }
}

window.callWaitingTimeoutRef = null;

function VoiceCallContainer() {

    let [voiceCallState, setVoiceCallState] = useSharedState(SubjectTypes.VOICE_CALL, new VoiceCallState(), true)
    console.log('voiceCallState >> ', voiceCallState.state)
    useEffect(() => {
        return () => {
            playWaitingCallAudio(false)
        }
    }, [])
    let [currentAgent] = useSharedState(SubjectTypes.CURRENT_AGENT, null, true)


    let allowMakeCall = WebRtcAudioService.allowMakeCall();

    if (!currentAgent || allowMakeCall) {
        playWaitingCallAudio(false)
        return null
    }

    let {agentImage, agentNickname} = currentAgent

    return <div className={"modal voice-call"}>
        <div className="modal-dialog">
            <div className="modal-content">
                <div className="modal-body" style={{margin: "auto"}}>
                    <img src={agentImage} alt="profile" className="agent-profile-image"/>
                    <p>{agentNickname}</p>
                    <CallingState voiceCallState={voiceCallState}/>
                </div>
                <div className="modal-footer justify-content-center">
                    <div className="row">
                        <div className="col-auto">
                            <button onClick={() => window.chatService.endCall()} type="button"
                                    className="btn btn-danger btn-lg ">
                                {I18nMessages.Titles.disconnect_call}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
}

function CallingState({voiceCallState}) {


    if (CallStateCodes.WAITING === voiceCallState.state) {
        playWaitingCallAudio(true);
        createWaitingTimeout(() => {
            if (CallStateCodes.WAITING === voiceCallState.state) {
                //playWaitingCallAudio(false)
                //updateSharedState(SubjectTypes.VOICE_CALL, {state: CallStateCodes.REJECTED})
                window.chatService.endCall()
            }
        })
    } else if (CallStateCodes.IDLE === voiceCallState.state ||
        CallStateCodes.REJECTED === voiceCallState.state) {
        playWaitingCallAudio(false)
    } else if (CallStateCodes.CALLING === voiceCallState.state) {
        clearWaitingTimeout()
        playWaitingCallAudio(false)
    }
    return <div>
        {voiceCallState.state === CallStateCodes.WAITING && I18nMessages.Titles.call_waiting_state}
        {voiceCallState.state === CallStateCodes.CALLING && <CallingTimer/>}
    </div>
}

function CallingTimer() {
    let [callTime, setCallTime] = useState(0);

    useEffect(() => {
        let interval = setInterval(() => {
            if (interval) {
                setCallTime((t) => t + 1)
            }
        }, 1000)
        return () => {
            interval = null
            window.clearInterval(interval)
        }
    }, [])

    return <div>
        <bdi>{callTime % 60} </bdi>
        :
        <bdi>{Math.floor(callTime / 60)} </bdi>
    </div>
}

function createWaitingTimeout(callback) {
    clearWaitingTimeout()
    window.callWaitingTimeoutRef = window.callWaitingTimeoutRef = setTimeout(callback, ApplicationConfig.VOICE_CALL_WAITING);
}

function clearWaitingTimeout() {
    if (window.callWaitingTimeoutRef) {
        window.clearTimeout(window.callWaitingTimeoutRef)
        window.callWaitingTimeoutRef = null;
    }
}

export default memo(VoiceCallContainer)