import {useSharedState} from "../../states/sharedState"
import MessageDeliveryStatus from "../../model/MessageDeliveryStatus";
import {ChatMessage} from "../../model";
import UserDetailsHolder from "../../util/UserDetailsHolder";
import ApplicationConfig from "../../util/ApplicationConfig";
import React, {useEffect} from "react";

function ChatConversion() {
    let {state: messages} = useSharedState("MESSAGES", [])
    let messageContainerRef;
    useEffect(() => {
        messageContainerRef.scrollTo(0, messageContainerRef.scrollHeight);
    }, [messages])

    return <div ref={(ref) => messageContainerRef = ref} className="chat-conversion">

        {
            messages && messages.map((message) => (
                <ChatMessageItem key={message.headers.messageId} message={message}/>
            ))
        }
    </div>
}

function ChatMessageItem({message}) {
    let deliveryStateIcon = '';
    if (message.deliveryState) {
        deliveryStateIcon = message.deliveryState === MessageDeliveryStatus.SERVER_DELIVERY ?
            'fa-check' : 'fa-check-double';
    }
    let isTextMessage = ChatMessage.isTextMessage(message);
    const MessageContent = isTextMessage ? TextMessageContent : FileMessageContent

    let downloadFormRef;
    return <div onClick={() => downloadFormRef.submit()}
                className={`chat-msg-item ${message.isMessageOut ?
                    'chat-msg-out-item' : 'chat-msg-in-item'}`}>
        <div className="row" style={{cursor: 'pointer'}}>
            <MessageContent message={message}/>
        </div>
        <div className="row">
            <div className="col-4 chat-msg-item-delivery">
                <i className={`message-delivery-status-icon fal fa-xs ${deliveryStateIcon}`}/>
            </div>
            <div className="col-8 chat-msg-item-time">
                {message.sentTime}
            </div>
        </div>
        {
            !isTextMessage && <FileDownloader formRef={(ref) => downloadFormRef = ref} fileId={message.payload}/>
        }
    </div>
}

function FileDownloader({formRef, fileId}) {
    let accessToken = UserDetailsHolder.getAccessToken();
    return <form ref={formRef} action={ApplicationConfig.fileEndpoint + "/download"}
                 method="POST" hidden={true} target="_blank">
        <input type="text" name="fileId" value={fileId} readOnly={true}/>
        <input type="text" name="access_token" value={accessToken} readOnly={true}/>
    </form>
}

function TextMessageContent({message}) {
    return <div className='col-12 p-2 chat-msg-content'
                style={{whiteSpace: 'pre-line'}}>
        {message.payload}
    </div>
}

function FileMessageContent({message}) {
    return <div className="py-2">
        <span className="fal fa-paperclip fa-mid"
              style={{verticalAlign: 'middle', padding: '0 0.2rem'}}>
        </span>
        <span className="msg-item-filename">
            {message.headers.fileName}
        </span>
    </div>
}

export default ChatConversion
