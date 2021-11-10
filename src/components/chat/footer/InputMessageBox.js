import {useEffect} from "react";

function InputMessageBox({sendTextMessage, value, onChange}) {

    let textareaRef;
    useEffect(() => textareaRef && textareaRef.focus(), [textareaRef])

    const keyPressHandler = (event) => {
        if ((event.code === 'Enter' || event.code === 'NumpadEnter') && !event.shiftKey) {
            event.preventDefault()
            sendTextMessage()
        }
    }
    return <textarea className="chat-input-message" name="chat_message"
                     placeholder="پیامی ارسال کنید ..."
                     ref={ref => textareaRef = ref}
                     value={value}
                     onChange={e => onChange(e.target.value)}
                     onKeyPress={keyPressHandler}
                     >
    </textarea>
}
export default InputMessageBox
