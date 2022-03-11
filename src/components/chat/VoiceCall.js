import React, {useCallback, useEffect, useState} from "react"
import {useSharedState} from "../../states/sharedState";
import SubjectTypes from "../../model/SubjectTypes";
import EventDispatcher from "../../utils/EventDispatcher";
import {EventTypes} from "../../model";
import VoiceCallState, {CallStateCodes} from "../../model/VoiceCallState";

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

function VoiceCall() {

    let [voiceCallState, setVoiceCallState] = useSharedState(SubjectTypes.VOICE_CALL, new VoiceCallState(), true)

    useEffect(() => {
        if (CallStateCodes.START_CALL === voiceCallState.state) {
            playAndPauseWaitingCallAudio(true);
        } else if (CallStateCodes.END_CALL === voiceCallState.state ||
            CallStateCodes.REJECTED_CALL === voiceCallState.state) {
            playAndPauseWaitingCallAudio(false)
        }
    }, [voiceCallState])

    useEffect(() => {
        return () => {
            playAndPauseWaitingCallAudio(false);
        }
    }, [])
    let [currentAgent] = useSharedState(SubjectTypes.CURRENT_AGENT, null, true)

    const handleEndCall = useCallback(() => {
        setVoiceCallState({state: CallStateCodes.END_CALL})
        playAndPauseWaitingCallAudio(true);
        window.chatService.endCall()
    }, []);
    if (!currentAgent || voiceCallState.allowMakeCall) {
        return null
    }
    let {agentImage, agentNickname} = currentAgent

    return <div className={"modal voice-call"}>
        <div className="modal-dialog">
            <div className="modal-content">
                <div className="modal-body" style={{margin: "auto"}}>
                    <img src={agentImage} alt="profile" className="agent-profile-image"/>
                    <p>{agentNickname}</p>
                </div>
                <div className="modal-footer justify-content-center">
                    <div className="row">
                        <div className="col-auto">
                            <button onClick={() => handleEndCall(false)} type="button"
                                    className="btn btn-danger btn-lg ">قطع
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
}

function Calling({agentImage, agentNickname}) {

}

function IncomingCall({agentImage, agentNickname}) {
    let {voiceCalling, setVoiceCalling} = useState()
    console.log("voiceCalling >> ", voiceCalling, setVoiceCalling)
    useEffect(() => setVoiceCalling("true"), [])
    const handleIncomingCall = useCallback((accept) => {
        if (accept) {
            setVoiceCalling(true)
            /* window.chatService.answerToCall(true).then(() => {
                 setVoiceCalling(true)
             })*/
        } else {
            //changeVisibleState()
        }
    }, []);

    return <div className={"modal voice-call"}>
        <div className="modal-dialog">
            <div className="modal-content">
                <div className="modal-header">
                    <h5 className="modal-title">شما تماس دریافتی دارید</h5>
                </div>
                <div className="modal-body" style={{margin: "auto"}}>
                    <img src={agentImage} alt="profile" className="agent-profile-image"/>
                    <p>{agentNickname}</p>
                </div>
                <div className="modal-footer justify-content-center">
                    <div className="row">
                        <div className="col-auto">
                            <button onClick={() => handleIncomingCall(false)} type="button" className="btn btn-danger ">
                                رد تماس
                            </button>
                        </div>
                        <div className="col-auto">
                            <button onClick={() => handleIncomingCall(true)} type="button"
                                    className="btn btn-success">پاسخ
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
}


export default VoiceCall