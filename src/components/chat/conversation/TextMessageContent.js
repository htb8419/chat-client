import {memo} from "react";

const TextMessageContent = ({textMessage}) => {
    return <div className='col-12 p-2 chat-msg-content' style={{whiteSpace: 'pre-line'}}>
        {textMessage}
    </div>
}

export default memo(TextMessageContent)
