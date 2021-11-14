import {useSharedState} from "../../../states/sharedState";
import SubjectTypes from "../../../model/SubjectTypes";
import MessageItemList from "./MessageItemList";
import {useEffect, useRef} from "react";

const ConversionContainer = () => {
    let messageContainerRef = useRef();
    let [messages] = useSharedState(SubjectTypes.CHAT_MESSAGES, [], true)

    useEffect(() => {
        messageContainerRef.current.scrollTo(0, messageContainerRef.current.scrollHeight);
    }, [messages])

    return <div ref={messageContainerRef} className="chat-conversion">
        <MessageItemList messages={messages}/>
    </div>
}

export default ConversionContainer
