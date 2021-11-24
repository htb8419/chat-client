import {memo, useEffect, useRef} from "react";
import useCustomEvent from "../../../states/useCustomEvent";
import {EventTypes} from "../../../model";

const InputMessageBox = ({sendTextMessage, value, setValue}) => {
    let emojiSymbol = useCustomEvent(EventTypes.ADD_EMOJI);
    let textareaRef = useRef(null)

    const keyPressHandler = (event) => {
        if ((event.code === 'Enter' || event.code === 'NumpadEnter') && !event.shiftKey) {
            event.preventDefault()
            sendTextMessage()
        }
    }
    const clipboardPasteHandler = (event) => {
        let items = event.clipboardData.items;
        if (items && items.length > 0) {
            let item = items[0];
            if (item.kind === 'file' && (item.type === 'image/png' || item.type === 'image/jpeg')) {
                window.chatService.uploadFile(item.getAsFile())
            }
        }
    }
    useEffect(() => textareaRef.current.focus(), []);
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
    }, [emojiSymbol,setValue]);

    return <textarea autoFocus={true}
                     className="chat-input-message" name="chat_message"
                     placeholder="پیامی ارسال کنید ..."
                     ref={textareaRef}
                     value={value}
                     onChange={e => setValue(e.target.value)}
                     onKeyPress={keyPressHandler}
                     onPaste={clipboardPasteHandler}
    >
    </textarea>
}
export default memo(InputMessageBox)
