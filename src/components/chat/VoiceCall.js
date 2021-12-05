import React from "react"

function VoiceCall() {
    const handleAnswerCall = () => {

    }
    const handleRejectCall = () => {

    }
    return <div className={"modal voice-call"}>
        <div className="modal-dialog">
            <div className="modal-content">
                <div className="modal-header">
                    <h5 dir="rtl" className="modal-title">شما تماس دریافتی دارید</h5>
                </div>
                <div className="modal-body">
                    <img alt="agent-profile"/>
                </div>
                <div className="modal-footer">
                    <button onClick={handleRejectCall} type="button" className="btn btn-danger" >انصراف</button>
                    <button onClick={handleAnswerCall} type="button" className="btn btn-success">پاسخ</button>
                </div>
            </div>
        </div>
    </div>
}


export default VoiceCall