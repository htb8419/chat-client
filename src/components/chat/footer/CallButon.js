import {memo} from "react";
import EventDispatcher from "../../../utils/EventDispatcher";
import {EventTypes} from "../../../model";

function ScreenRecorderButton() {

    return <i onClick={()=>{
        EventDispatcher.dispatchEvent(EventTypes.START_VOICE_CALL,{})
        window.chatService.call()
    }} className="col-auto fal fa-phone fa-mid" title="screen recording"/>
}

export default memo(ScreenRecorderButton)
