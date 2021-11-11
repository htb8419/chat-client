import {useCallback, useEffect, useRef, useState} from "react";
import ChatService from "../../../services/ChatService";
import InputMessageBox from './InputMessageBox'
import ScreenRecorderButton from "./ScreenRecorderButton";
import SendScreenshotButton from "./SendScreenshotButton";
import SendFileButton from './SendFileButton'
import SendTextButton from './SendTextButton'
import SendEmojiButton from "./SendEmojiButton";
import {fromEvent} from "rxjs";
import ChatApplicationEvents from "../../../model/EventTypes";
import {getSharedState} from "../../../states/sharedState";

function ChatFooterContainer() {
    let [visibleFileIcon, setVisibleFileIcon] = useState(true)
    let [message, setMessage] = useState("")
    const sendTextMessage = () => {
        let textMessage = message.trim()
        if (message) {
            ChatService.sendTextMessage(textMessage)
            setMessage("")
        }
    }

    let [textareaRef,updateTextareaRef] = useState(null)
    //let setTextareaRef=useEffect((),[t]);
    let setTextareaRef = useCallback((ref)=>{
        ref.current.focus()
        updateTextareaRef(ref.getBoundingClientRect())

    }, [])
    useEffect(() => {
        if (!visibleFileIcon && message === '') {
            setVisibleFileIcon(true)
        } else {
            if (visibleFileIcon && message.length > 0) {
                setVisibleFileIcon(false)
            }
        }
    }, [message])

    useEffect(() => {
        const emojiSubscription = getSharedState("CHAT_EMOJI").subscribe(emoji => {
            console.log('add this emoji >> ', emoji, textareaRef)
            if (emoji && textareaRef) {
                let cursorPosition = textareaRef.current.selectionStart

                setMessage((m) => {
                    let section1 = m.substring(0, cursorPosition)
                    let section2 = m.substring(cursorPosition)
                    return section1 + emoji + section2
                })
                //textareaRef.selectionStart(cursorPosition+1)
                textareaRef.current.focus();
            }
        })
        const subscription = fromEvent(window, ChatApplicationEvents.SEND_FILE).subscribe(message => {
            ChatService.sendFileMessage(message.detail)
        })
        return () => {
            emojiSubscription.unsubscribe()
            subscription.unsubscribe()
        }
    }, []);


    return <div className="chat-box-footer">
        <div className="row m-0" style={{height: '100%'}}>
            <div className="col-9 px-1">
                <InputMessageBox setTextareaRef={setTextareaRef}
                                 sendTextMessage={sendTextMessage}
                                 value={message} onChange={setMessage}/>
            </div>
            <div className="col-3 p-1">
                <div className="row m-0" style={{justifyContent: 'flex-end'}}>
                    <ScreenRecorderButton/>
                    <SendScreenshotButton/>
                    <SendEmojiButton/>
                    <SendFileButton render={visibleFileIcon}/>
                    <SendTextButton render={!visibleFileIcon} onClick={sendTextMessage}/>
                </div>
            </div>
        </div>
    </div>
}


export default ChatFooterContainer;
