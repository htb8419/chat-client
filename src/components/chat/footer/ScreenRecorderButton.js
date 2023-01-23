import {startScreenRecording} from "../../../utils/ScreenRecording";
import {memo} from "react";

function ScreenRecorderButton() {
    const onClick=()=>{
        window.chatApplication.endCall()
    }
    return <i onClick={onClick} className="col-auto fal fa-video fa-mid" title="screen recording"/>
}

export default memo(ScreenRecorderButton)
