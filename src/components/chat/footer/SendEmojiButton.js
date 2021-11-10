import {useSharedState} from "../../../states/sharedState";

function SendEmojiButton() {
    let {state, setState} = useSharedState("CHAT_CONFIG", {})
    return <i onClick={()=>
        setState({visibleEmojiContainer: !state['visibleEmojiContainer']})
    } className="col-auto p-0 fal fa-smile fa-mid" title="add emoji"/>
}

export default SendEmojiButton
