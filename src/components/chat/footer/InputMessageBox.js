import {memo, useEffect, useRef} from "react";
import useCustomEvent from "../../../states/useCustomEvent";
import {ConnectionStates, EventTypes, SubjectTypes} from "../../../model";
import {useSharedState} from "../../../states/sharedState";
import I18nMessages from "../../../utils/I18nMessages";

let typingTimer,
    timeoutVal = 2000, isTyping = false;

const InputMessageBox = ({sendTextMessage, value, setValue}) => {
    let [connectionState] = useSharedState(SubjectTypes.CONNECTION_STATE, null, true)
    let emojiSymbol = useCustomEvent(EventTypes.ADD_EMOJI);
    let textareaRef = useRef(null)

    useEffect(() => {
        console.log('useEffect onChangeConnectState')
        let disabled = (connectionState && connectionState.state !== ConnectionStates.CONNECTED)
        textareaRef.current.disabled = disabled
        textareaRef.current.readonly = disabled
        if (!disabled) {
            textareaRef.current.focus()
        }
    }, [connectionState])

    const keyPressHandler = (event) => {
        if ((event.code === 'Enter' || event.code === 'NumpadEnter') && !event.shiftKey) {
            event.preventDefault()
            sendTextMessage()
        } else if (!isTyping) {
            isTyping = true;
            window.clearTimeout(typingTimer);
            window.chatService.buildAndSendEvent(EventTypes.TYPING_STATE, {state: 'TYPING'})
        }
    }

    const keyUpHandler = () => {
        if (typingTimer) {
            window.clearTimeout(typingTimer)
        }
        typingTimer = window.setTimeout(() => {
            if (isTyping) {
                isTyping = false;
                window.chatService.buildAndSendEvent(EventTypes.TYPING_STATE, {state: 'STOPPED_TYPING'})
            }
        }, timeoutVal);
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
    useEffect(() => {
        textareaRef.current.focus()
        textareaRef.current.readonly = true
        textareaRef.current.disabled = true
    }, [textareaRef.current]);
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
    }, [emojiSymbol, setValue]);

    return <textarea id="input-message"
                     autoFocus={true}
                     className="chat-input-message" name="chat_message"
                     placeholder={I18nMessages.Info.startConversationNote}
                     ref={textareaRef}
                     value={value}
                     onChange={e => setValue(e.target.value)}
                     onKeyPress={keyPressHandler}
                     onKeyUp={keyUpHandler}
                     onPaste={clipboardPasteHandler}>
    </textarea>
}
export default memo(InputMessageBox)
