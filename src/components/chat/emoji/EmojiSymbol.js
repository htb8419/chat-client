import React from "react";
import {getSharedState} from "../../../states/sharedState";

const EmojiSymbol = ({symbol}) => {
    //console.log('render emoji >> ', symbol)

    return <span onClick={() => getSharedState("CHAT_EMOJI").next(symbol)} className="emoji-icon">{symbol}</span>
}

export default React.memo(EmojiSymbol)
