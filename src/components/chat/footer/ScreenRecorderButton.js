import {startScreenRecording} from "../../../utils/ScreenRecording";
import {memo} from "react";
import {EventTypes} from "../../../model";

function ScreenRecorderButton() {
    const onClickHandler=()=>{
        window.chatService.buildAndSendEvent(EventTypes.WEBRTC_CONNECTION_REQUEST,{voice:true})
    }
    return <i onClick={onClickHandler} className="col-auto fal fa-video fa-mid" title="mack call"/>
}

export default memo(ScreenRecorderButton)
