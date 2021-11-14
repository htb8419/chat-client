import {useSharedState} from "../../../states/sharedState";
import EmojiRow from "./EmojiRow";
import SubjectTypes from "../../../model/SubjectTypes";

const EMOJI_LIST = [
    ['😄', '😃', '🙂', '🙃', '🤗', '😎'],
    ['🤔', '🤨', '😐', '🙄', '😕', '😮'],
    ['🙁', '😒', '😤', '😢', '😭', '😟'],
    ['☝', '👌', '👏', '🙏', '🌹', '🌷'],
]

function EmojiContainer() {
    let [state] = useSharedState(SubjectTypes.VISIBLE_EMOJI_CONTAINER, false)
    return <div id="emoji-container" hidden={!state}>
        <div className="row row-cols-1 m-1">
            {
                EMOJI_LIST.map((row, index) => <EmojiRow key={index} emojiList={row}/>)
            }
        </div>
    </div>
}

export default EmojiContainer
