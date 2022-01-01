import {memo} from "react";
import {EventTypes} from "../../../model";
import EventDispatcher from "../../../utils/EventDispatcher";

function ScreenRecorderButton() {

    return <i onClick={() => {
        EventDispatcher.dispatchEvent(EventTypes.START_VOICE_CALL)
    }} className="col-auto fal fa-phone fa-mid" title="call"/>
}

export default memo(ScreenRecorderButton)
