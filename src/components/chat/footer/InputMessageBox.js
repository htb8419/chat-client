import {memo, useEffect, useRef} from "react";
import useCustomEvent from "../../../states/useCustomEvent";
import {ApplicationEventTypes} from "../../../model";
import FileApi from "../../../api/FileApi";

const InputMessageBox = ({sendTextMessage, value, setValue}) => {
    let emojiSymbol = useCustomEvent(ApplicationEventTypes.ADD_EMOJI);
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
                let file = item.getAsFile();
                FileApi.upload(file)
            }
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
                     onPaste={clipboardPasteHandler}
    >
    </textarea>
}
export default memo(InputMessageBox)
