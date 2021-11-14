import MessageItemContent from "./MessageItemContent";
import MessageItemFooter from "./MessageItemFooter";

const MessageItem = ({message}) => {
    let {isMessageOut, deliveryState, messageTime} = message;
    return <div className={`chat-msg-item ${isMessageOut ? 'chat-msg-out-item' : 'chat-msg-in-item'}`}>
        <MessageItemContent message={message}/>
        <MessageItemFooter deliveryState={deliveryState} messageTime={messageTime}/>
    </div>
}
export default MessageItem
