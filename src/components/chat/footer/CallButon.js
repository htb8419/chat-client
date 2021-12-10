import {memo} from "react";
import {sendWebRtcOffer} from "../../../services/chat/WebRtcConnection";
import EventDispatcher from "../../../utils/EventDispatcher";
import {EventTypes} from "../../../model";

function ScreenRecorderButton() {

    return <i onClick={()=>{
        EventDispatcher.dispatchEvent(EventTypes.START_VOICE_CALL,{})
        EventDispatcher.dispatchEvent(EventTypes.WEBRTC_OFFER,{})

    }} className="col-auto fal fa-phone fa-mid" title="screen recording"/>
}

export default memo(ScreenRecorderButton)
