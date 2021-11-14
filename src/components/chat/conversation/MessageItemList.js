import ChatMessageItem from "./MessageItem";

const MessageItemList=({messages})=>{
    console.log('mmmmmmmmmmmmm > ',messages)
    if (!Array.isArray(messages)) {
        return null
    }

    return messages.map(message => <ChatMessageItem key={message.headers.messageId} message={message}/>)
}

export default MessageItemList
