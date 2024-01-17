import {memo} from "react";

function SendEmojiButton({onClick}) {
    return <i onClick={()=>{
        window.communicationClient.pauseLocalMedia()
    }} className="col-auto fal fa-smile fa-mid" title="add emoji"/>
}

export default memo(SendEmojiButton)
