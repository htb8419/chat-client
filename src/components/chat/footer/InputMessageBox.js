import {memo, useEffect, useRef} from "react";
import {getSharedState} from "../../../states/sharedState";

const InputMessageBox = ({sendTextMessage, value, setValue}) => {

    const keyPressHandler = (event) => {
        if ((event.code === 'Enter' || event.code === 'NumpadEnter') && !event.shiftKey) {
            event.preventDefault()
            sendTextMessage()
        }
    }

    let textareaRef = useRef(null)
    useEffect(() => {
        textareaRef.current.focus()
        const emojiSubscription = getSharedState("CHAT_EMOJI").subscribe(emoji => {
            console.log('add this emoji >> ', emoji, textareaRef)
            if (emoji && textareaRef && textareaRef.current) {
                let cursorPosition = textareaRef.current.selectionStart

                setValue((m) => {
                    let section1 = m.substring(0, cursorPosition)
                    let section2 = m.substring(cursorPosition)
                    return section1 + emoji + section2
                })
                //textareaRef.selectionStart(cursorPosition+1)
                textareaRef.current.focus();
            }
        })
        /*  const subscription = fromEvent(window, ChatApplicationEvents.SEND_FILE).subscribe(message => {
              ChatService.sendFileMessage(message.detail)
          })*/
        return () => {
            emojiSubscription.unsubscribe()

        }
    }, []);
    return <textarea className="chat-input-message" name="chat_message"
                     placeholder="پیامی ارسال کنید ..."
                     ref={textareaRef}
                     value={value}
                     onChange={e => setValue(e.target.value)}
                     onKeyPress={keyPressHandler}
    >
    </textarea>
}
export default memo(InputMessageBox)
