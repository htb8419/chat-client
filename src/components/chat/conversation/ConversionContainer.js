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
        <video id="localVideo" autoPlay={true} controls={true} muted width={256} height={144}/>
        {/*<audio id="localAudio" autoPlay={true} controls={true} muted={true}/>*/}

        <video id="remoteVideo" autoPlay={true} controls={true} width={256} height={144}/>
        {/*<audio id="remoteAudio" autoPlay={true} controls={true}/>*/}
        <MessageItemList messages={messages}/>
    </div>
}

export default ConversionContainer
