import {memo, useEffect, useRef} from "react";
import useCustomEvent from "../../../states/useCustomEvent";
import {ApplicationEventTypes} from "../../../model";

const InputMessageBox = ({sendTextMessage, value, setValue}) => {
    let emojiSymbol = useCustomEvent(ApplicationEventTypes.ADD_EMOJI);
    let textareaRef = useRef(null)

    const keyPressHandler = (event) => {
        if ((event.code === 'Enter' || event.code === 'NumpadEnter') && !event.shiftKey) {
            event.preventDefault()
            sendTextMessage()
        }
    }
    useEffect(() => textareaRef.current.focus(), [textareaRef.current]);
    useEffect(() => {
        let textAreaEl = textareaRef.current;
        if (emojiSymbol && textAreaEl) {
            let cursorPosition = textAreaEl.selectionStart
            setValue((m) => {
                let section1 = m.substring(0, cursorPosition)
                let section2 = m.substring(cursorPosition)
                return section1 + emojiSymbol.symbol + section2
            })
            //textAreaEl.selectionStart(cursorPosition+1)
            textAreaEl.focus();
        }
    }, [emojiSymbol]);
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
