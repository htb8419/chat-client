import React, {useCallback, useEffect, useState} from "react"
import {useSharedState} from "../../states/sharedState";
import SubjectTypes from "../../model/SubjectTypes";

function VoiceCall({changeVisibleState}) {
    let {voiceCalling, setVoiceCalling} = useState()
    console.log("voiceCalling >> ", voiceCalling, setVoiceCalling)
    useEffect(() => setVoiceCalling("true"), [])
    const handleIncomingCall = useCallback((accept) => {
        if (accept) {
            window.chatService.answerToCall(true).then(() => {
                setVoiceCalling(true)
            })
        } else {
            changeVisibleState()
        }
    }, []);
    const handleEndCall = useCallback(() => {
        console.log("end voice call ")
        window.chatService.endCall().then(() => {
            changeVisibleState()
        })
    }, []);

    let [currentAgent] = useSharedState(SubjectTypes.CURRENT_AGENT, null, true)

    if (!currentAgent) {
        return null
    }
    let {agentImage, agentNickname} = currentAgent
    return voiceCalling ?
        <Calling agentImage={agentImage} agentNickname={agentNickname} handleEndCall={handleEndCall}/> :
        <IncomingCall agentImage={agentImage} agentNickname={agentNickname} handleIncomingCall={handleIncomingCall}/>
}

function Calling({agentImage, agentNickname, handleEndCall}) {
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
                            <button onClick={() => handleEndCall(false)} type="button" className="btn btn-danger ">قطع
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
}

function IncomingCall({agentImage, agentNickname, handleIncomingCall}) {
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