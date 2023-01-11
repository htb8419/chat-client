import MessageItemContent from "./MessageItemContent";
import MessageItemFooter from "./MessageItemFooter";
import {useId} from "react";

const MessageItem = ({message}) => {
    let {isMessageOut,clientMessageId, deliveryState, messageTime} = message;

    return <div className={`chat-msg-item ${isMessageOut ? 'chat-msg-out-item' : 'chat-msg-in-item'}`}>
        <MessageItemContent key={clientMessageId} message={message}/>
        <MessageItemFooter deliveryState={deliveryState} messageTime={messageTime}/>
    </div>
}
export default MessageItem
