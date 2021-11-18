import EmojiRow from "./EmojiRow";
import {memo} from "react";

const EMOJI_LIST = [
    ['😄', '😃', '🙂', '🙃', '🤗', '😎'],
    ['🤔', '🤨', '😐', '🙄', '😕', '😮'],
    ['🙁', '😒', '😤', '😢', '😭', '😟'],
    ['☝', '👌', '👏', '🙏', '🌹', '🌷'],
]

function EmojiContainer({visible}) {
    return <div id="emoji-container" hidden={!visible}>
        <div className="row row-cols-1 m-1">
            {
                EMOJI_LIST.map((row, index) => <EmojiRow key={index} emojiList={row}/>)
            }
        </div>
    </div>
}

export default memo(EmojiContainer)
