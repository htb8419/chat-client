import React from "react";
import {useSharedState} from "../../states/sharedState";

const EMOJI_LIST = [
    ['😄', '😃', '🙂', '🙃', '🤗', '😎'],
    ['🤔', '🤨', '😐', '🙄', '😕', '😮'],
    ['🙁', '😒', '😤', '😢', '😭', '😟'],
    ['☝', '👌', '👏', '🙏', '🌹', '🌷'],
]

function EmojiContainer() {
    let {state} = useSharedState("CHAT_CONFIG", {})
    if (!state['visibleEmojiContainer']) {
        return null
    }
    return <div id="emoji-container">
        <div className="row row-cols-1 m-1">
            {
                EMOJI_LIST.map((row, index) => <EmojiRow key={index} emojiList={row}/>)
            }
        </div>
    </div>
}

function EmojiRow({emojiList}) {
    return <div className="row row-cols-6 m-1">
        {
            emojiList.map(symbol => <Emoji key={symbol} symbol={symbol}/>)
        }
    </div>
}

function Emoji({symbol}) {
    return <div className="emoji-icon">{symbol}</div>
}

export default EmojiContainer
