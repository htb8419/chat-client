import {startScreenRecording} from "../../../utils/ScreenRecording";
import {memo} from "react";

function ScreenRecorderButton() {
    return <i onClick={startScreenRecording} className="col-auto p-0 fal fa-video fa-mid" title="screen recording"/>
}

export default memo(ScreenRecorderButton)
