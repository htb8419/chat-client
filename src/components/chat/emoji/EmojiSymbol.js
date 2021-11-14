import React from "react";
import EventDispatcher from "../../../util/EventDispatcher";
import {ApplicationEventTypes} from "../../../model";

const EmojiSymbol = ({symbol}) => {
    return <span onClick={() => EventDispatcher.dispatchEvent(ApplicationEventTypes.ADD_EMOJI,{symbol})} className="emoji-icon">{symbol}</span>
}

export default React.memo(EmojiSymbol)
