import {useSharedState} from "../../states/sharedState"
import MessageDeliveryStatus from "../../model/MessageDeliveryStatus";

function ChatConversion() {
    let {state: messages} = useSharedState("MESSAGES", [])
console.log("render ChatConversion")
    return <div className="chat-conversion col" id="chat_fullscreen">
        {
            messages && messages.map((message, index) => (
                <ChatMessageItem key={message.headers.messageId} message={message}/>
            ))
        }
    </div>
}

function ChatMessageItem({message}) {
    let deliveryStateIcon='';
    if(message.deliveryState) {
        deliveryStateIcon = message.deliveryState === MessageDeliveryStatus.SERVER_DELIVERY ? 'fa-check' : 'fa-check-double';
    }
    return <div className={`chat-msg-item  ${message.isMessageOut ? 'chat-msg-out-item' :'chat-msg-in-item'}`}
                data-message-id={message.headers.messageId}>
        <div className="row" style={{cursor: 'pointer'}}>
            <div className='col-12 p-2 chat-msg-content'
                 style={{whiteSpace: 'pre-line'}}>
                {message.payload}
            </div>
        </div>
        <div className="row">
            <div className="col-4 chat-msg-item-delivery">
                <i className={`message-delivery-status-icon fal fa-xs ${deliveryStateIcon}`}/>
            </div>
            <div className="col-8 chat-msg-item-time">
                {message.sentTime}
            </div>
        </div>
    </div>
}

export default ChatConversion
