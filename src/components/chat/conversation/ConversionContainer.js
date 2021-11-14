import {getSharedState,  useSharedState} from "../../../states/sharedState";
import SubjectTypes from "../../../model/SubjectTypes";
import MessageItemList from "./MessageItemList";
import {useEffect, useRef, useState} from "react";
import ChatApplicationEvents from "../../../model/EventTypes";

const ConversionContainer=()=> {
    let messageContainerRef = useRef();
    let [messages,setMessages]=useState([])

    useEffect(()=>{
        let messagesState = getSharedState(SubjectTypes.CHAT_MESSAGES,[],true);
        let messagesSubscription=messagesState.subscribe(newState => {
            if(!newState){
                return
            }
            setMessages(newState)
            messageContainerRef.current.scrollTo(0, messageContainerRef.current.scrollHeight);
        })
        let eventSubscription=getSharedState(SubjectTypes.CHAT_EVENT).subscribe(message => {
            if(message.getEventType()=== ChatApplicationEvents.MESSAGE_DELIVERY) {
                let {messageId, deliveryStatus} = message.payload;
                let messageList=messagesState.value
                console.log('messageListmessageListmessageListmessageListmessageList > ',messageList)
                messageList.filter(m => m.getMessageId() === messageId)
                    .map(m => m.deliveryState = deliveryStatus)
                messagesState.next(messageList)
            }
        })
        return ()=>{
            messagesSubscription.unsubscribe()
            eventSubscription.unsubscribe()
        }
    },[])


    return <div ref={messageContainerRef} className="chat-conversion">
        <MessageItemList messages={messages}/>
    </div>
}

export default ConversionContainer
