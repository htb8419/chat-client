import React, {memo, useEffect, useState} from "react"
import {updateSharedState, useSharedState} from "../../states/sharedState";
import SubjectTypes from "../../model/SubjectTypes";
import VoiceCallState, {CallStateCodes} from "../../model/VoiceCallState";
import WebRtcAudioService from "../../services/chat/WebRtcAudioService";
import I18nMessages from "../../utils/I18nMessages";
import Notify from "../../utils/BrowserNotify";

let audio;

function playAndPauseWaitingCallAudio(playAudio) {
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

    useEffect(() => {
        if (CallStateCodes.WAITING === voiceCallState.state) {
            playAndPauseWaitingCallAudio(true);
            window.callWaitingTimeoutRef = setTimeout(() => {
                updateSharedState(SubjectTypes.VOICE_CALL, {state: CallStateCodes.REJECTED})
                Notify(I18nMessages.Warn.callRejected)
                window.chatService.endCall()
            }, 10000)
        } else if (CallStateCodes.IDLE === voiceCallState.state ||
            CallStateCodes.REJECTED === voiceCallState.state) {
            playAndPauseWaitingCallAudio(false)
        } else if (CallStateCodes.CALLING === voiceCallState.state) {
            window.clearTimeout(window.callWaitingTimeoutRef)
            window.callWaitingTimeoutRef = null;
            playAndPauseWaitingCallAudio(false)
        }
    }, [voiceCallState])

    useEffect(() => {
        return () => {
            playAndPauseWaitingCallAudio(false);
        }
    }, [])
    let [currentAgent] = useSharedState(SubjectTypes.CURRENT_AGENT, null, true)


    let allowMakeCall = WebRtcAudioService.allowMakeCall();

    if (!currentAgent || allowMakeCall) {
        return null
    }

    let {agentImage, agentNickname} = currentAgent
    console.log("render VoiceCallContainer >>> ", new Date())
    return <div className={"modal voice-call"}>
        <div className="modal-dialog">
            <div className="modal-content">
                <div className="modal-body" style={{margin: "auto"}}>
                    <img src={agentImage} alt="profile" className="agent-profile-image"/>
                    <p>{agentNickname}</p>
                    <CallingTimer/>
                </div>
                <div className="modal-footer justify-content-center">
                    <div className="row">
                        <div className="col-auto">
                            <button onClick={() => window.chatService.endCall()} type="button"
                                    className="btn btn-danger btn-lg ">
                                {
                                    I18nMessages.Titles.disconnect_call
                                }
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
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

export default memo(VoiceCallContainer)