import {memo} from "react";

const InputMessageBox=({setTextareaRef,sendTextMessage, value, onChange})=> {

    const keyPressHandler = (event) => {
        if ((event.code === 'Enter' || event.code === 'NumpadEnter') && !event.shiftKey) {
            event.preventDefault()
            sendTextMessage()
        }
    }

    return <textarea className="chat-input-message" name="chat_message"
                     placeholder="پیامی ارسال کنید ..."
                     ref={setTextareaRef}
                     value={value}
                     onChange={e => onChange(e.target.value)}
                     onKeyPress={keyPressHandler}
                     >
    </textarea>
}
export default memo(InputMessageBox)
