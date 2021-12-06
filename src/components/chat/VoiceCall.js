import React from "react"
import {useSharedState} from "../../states/sharedState";
import SubjectTypes from "../../model/SubjectTypes";

function VoiceCall({hidden}) {
    const handleAnswerCall = () => {
        window.chatService.answerToCall(true).then(()=>{

        })
    }
    const handleRejectCall = () => {

    }
    let [currentAgent] = useSharedState(SubjectTypes.CURRENT_AGENT, null, true)

    if (!currentAgent) {
        return null
    }
    let {agentNickname, agentImage} = currentAgent
    return <div className={"modal voice-call"} hidden={hidden}>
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
                        <div className="col-4">
                            <button onClick={handleRejectCall} type="button" className="btn btn-danger ">انصراف</button>
                        </div>
                        <div className="col-4">
                            <button onClick={handleAnswerCall} type="button" className="btn btn-success">پاسخ</button>
                        </div>


                    </div>
                </div>
            </div>
        </div>
    </div>
}


export default VoiceCall