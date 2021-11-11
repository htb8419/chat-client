import {useSharedState} from "../../../states/sharedState";
import EmojiRow from "./EmojiRow";
import {useCallback, useState} from "react";

const EMOJI_LIST = [
    ['😄', '😃', '🙂', '🙃', '🤗', '😎'],
    ['🤔', '🤨', '😐', '🙄', '😕', '😮'],
    ['🙁', '😒', '😤', '😢', '😭', '😟'],
    ['☝', '👌', '👏', '🙏', '🌹', '🌷'],
]

function EmojiContainer() {
    let {state} = useSharedState("CHAT_CONFIG", {})

    return <div id="emoji-container" hidden={!state['visibleEmojiContainer']}>
        <div className="row row-cols-1 m-1">
            {
                EMOJI_LIST.map((row, index) => <EmojiRow key={index} emojiList={row}/>)
            }
        </div>
    </div>
}

export default EmojiContainer
