import {memo} from "react";

function SendEmojiButton({onClick}) {
    return <i onClick={onClick} className="col-auto p-0 fal fa-smile fa-mid" title="add emoji"/>
}

export default memo(SendEmojiButton)
