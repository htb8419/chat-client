import React from "react";
import EventDispatcher from "../../../utils/EventDispatcher";
import {EventTypes} from "../../../model";

const EmojiSymbol = ({symbol}) => {
    return <span onClick={() => EventDispatcher.dispatchEvent(EventTypes.ADD_EMOJI,{symbol})} className="emoji-icon">{symbol}</span>
}

export default React.memo(EmojiSymbol)
