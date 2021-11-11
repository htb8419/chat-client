import {memo} from "react";
import EmojiSymbol from "./EmojiSymbol";

const EmojiRow=({emojiList})=> {

    return <div className="row row-cols-6 m-1">
        {
            emojiList.map(symbol => <EmojiSymbol key={symbol} symbol={symbol}/>)
        }
    </div>
}

export default memo(EmojiRow)
