import MessageItemContent from "./MessageItemContent";
import MessageItemFooter from "./MessageItemFooter";
import {memo} from "react";

const MessageItem = ({message}) => {

    return <div className={`chat-msg-item ${message.isMessageOut ? 'chat-msg-out-item' : 'chat-msg-in-item'}`}>
        <MessageItemContent message={message}/>
        <MessageItemFooter deliveryState={message.deliveryState} messageTime={message.messageTime}/>
    </div>
}
export default MessageItem
