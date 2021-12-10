import React, {useCallback, useEffect, useState} from "react";
import InputMessageBox from './InputMessageBox'
import ScreenRecorderButton from "./ScreenRecorderButton";
import SendScreenshotButton from "./SendScreenshotButton";
import SendFileButton from './SendFileButton'
import SendTextButton from './SendTextButton'
import SendEmojiButton from "./SendEmojiButton";
import {EmojiContainer} from "../../index";
import CallButon from "./CallButon";

function ChatFooterContainer() {
    let [visibleFileIcon, setVisibleFileIcon] = useState(true)
    let [visibleEmojiContainer, setVisibleEmojiContainer] = useState(false)
    let [message, setMessage] = useState("")


    const sendTextMessage = useCallback(() => {
        let textMessage = message.trim()
        if (textMessage) {
            setMessage("")
            setVisibleEmojiContainer(false)
            window.chatService.sendTextMessage(textMessage)
        }
    }, [message])
    const onClickEmojiButton = useCallback(() => setVisibleEmojiContainer(s => !s), [])

    useEffect(() => setVisibleFileIcon(message === ''), [message])

    const keyPressHandler = (event) => {
        if (event.code === "Escape") {
            setVisibleEmojiContainer(false)
        }
    }

    return <React.Fragment>
        <EmojiContainer visible={visibleEmojiContainer}/>
        <div className="chat-box-footer" onKeyDown={keyPressHandler}>
            <div className="row p-1" style={{height: '100%'}}>
                <div className="col-8">
                    <InputMessageBox sendTextMessage={sendTextMessage}
                                     value={message} setValue={setMessage}/>
                </div>
                <div className="col-4 gy-1">
                    <div className="row gx-1" style={{justifyContent: 'center'}}>
                        <CallButon/>
                        <ScreenRecorderButton/>
                        <SendScreenshotButton/>
                        <SendEmojiButton onClick={onClickEmojiButton}/>
                        {visibleFileIcon && <SendFileButton/>}
                        {!visibleFileIcon && <SendTextButton onClick={sendTextMessage}/>}
                    </div>
                </div>
            </div>
        </div>
    </React.Fragment>
}


export default ChatFooterContainer;
