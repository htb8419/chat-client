import React, {memo, useCallback, useEffect, useState} from "react"
import {useSharedState} from "../../states/sharedState";
import SubjectTypes from "../../model/SubjectTypes";
import VoiceCallState, {CallStateCodes} from "../../model/VoiceCallState";
import WebRtcAudioService from "../../services/chat/WebRtcAudioService";
import I18nMessages from "../../utils/I18nMessages";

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
window.callWaitingTimeoutRef=null;
function VoiceCallContainer() {

    let [voiceCallState, setVoiceCallState] = useSharedState(SubjectTypes.VOICE_CALL, new VoiceCallState(), true)

    useEffect(() => {
        if (CallStateCodes.WAITING === voiceCallState.state) {
            playAndPauseWaitingCallAudio(true);
            window.callWaitingTimeoutRef=setTimeout(()=>{
                setVoiceCallState({state: CallStateCodes.IDLE})
            },5000)
        } else if (CallStateCodes.IDLE === voiceCallState.state ||
            CallStateCodes.CALLING === voiceCallState.state ||
            CallStateCodes.REJECTED === voiceCallState.state) {
            playAndPauseWaitingCallAudio(false)
        }else if(CallStateCodes.CALLING=== voiceCallState.state){

        }
    }, [voiceCallState])

    useEffect(() => {
        return () => {
            playAndPauseWaitingCallAudio(false);
        }
    }, [])
    let [currentAgent] = useSharedState(SubjectTypes.CURRENT_AGENT, null, true)


    let allowMakeCall = WebRtcAudioService.allowMakeCall();
    console.log("allowMakeCall >>> ", allowMakeCall, ' VcState >> ', voiceCallState)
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
                            <button onClick={() =>  window.chatService.endCall()} type="button"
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
    let [callTime,setCallTime]=useState('00:00');
    setInterval(()=>{
        setCallTime(new Date().toString())
    },1000)
    return <div>{callTime}</div>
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


export default memo(VoiceCallContainer)