import ChatMessageItem from "./MessageItem";

const MessageItemList=({messages})=>{

    if (!Array.isArray(messages)) {
        return null
    }else if(messages.length===0){
        return null
    }

    return messages.map(message =>{
       return <ChatMessageItem key={message.clientMessageId} message={message}/>
    })
}

export default MessageItemList
