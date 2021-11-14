import ChatMessageItem from "./MessageItem";

const MessageItemList=({messages})=>{

    if (!Array.isArray(messages)) {
        return null
    }else if(messages.length===0){
        return null
    }

    return messages.map(message => <ChatMessageItem key={message.headers.messageId} message={message}/>)
}

export default MessageItemList
