import {useEffect, useState} from "react";
import ChatService from "../../../services/ChatService";
import InputMessageBox from './InputMessageBox'
import ScreenRecorderButton from "./ScreenRecorderButton";
import SendScreenshotButton from "./SendScreenshotButton";
import SendFileButton from './SendFileButton'
import SendTextButton from './SendTextButton'
import SendEmojiButton from "./SendEmojiButton";
import {fromEvent} from "rxjs";
import ChatApplicationEvents from "../../../model/EventTypes";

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
        const subscription = fromEvent(window, ChatApplicationEvents.SEND_FILE).subscribe(message => {
            ChatService.sendFileMessage(message.detail)
        })
        return () => subscription.unsubscribe();
    }, []);

    return <div className="chat-box-footer col">
        <div className="row m-0" style={{height: '100%'}}>
            <div className="col-9 px-1">
                <InputMessageBox sendTextMessage={sendTextMessage}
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
