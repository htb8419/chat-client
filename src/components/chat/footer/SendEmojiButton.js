import {memo} from "react";
import {useSharedState} from "../../../states/sharedState";
import SubjectTypes from "../../../model/SubjectTypes";

function SendEmojiButton() {
    let [state, setState] = useSharedState(SubjectTypes.VISIBLE_EMOJI_CONTAINER, false)
    return <i onClick={() => setState(!state)
    } className="col-auto p-0 fal fa-smile fa-mid" title="add emoji"/>
}

export default memo(SendEmojiButton)
