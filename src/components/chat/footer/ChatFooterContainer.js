import React, {useCallback, useEffect, useState} from "react";
import InputMessageBox from './InputMessageBox'
import ScreenRecorderButton from "./ScreenRecorderButton";
import SendScreenshotButton from "./SendScreenshotButton";
import SendFileButton from './SendFileButton'
import SendTextButton from './SendTextButton'
import SendEmojiButton from "./SendEmojiButton";
import {EmojiContainer} from "../../index";
import CallButton from "./CallButton";
import {getSharedState, updateSharedState} from "../../../states/sharedState";
import {SubjectTypes} from "../../../model";


function ChatFooterContainer() {
    let [visibleFileIcon, setVisibleFileIcon] = useState(true)
    let [visibleEmojiContainer, setVisibleEmojiContainer] = useState(false)
    let [message, setMessage] = useState("")


    const sendTextMessage = useCallback(() => {
        let textMessage = message.trim()
        if (textMessage) {
            setMessage("")
            setVisibleEmojiContainer(false)
            window.chatApplication.sendInstantMessage(textMessage,null,(message)=>{
                let messageState = getSharedState(SubjectTypes.CHAT_MESSAGES)
                updateSharedState(SubjectTypes.CHAT_MESSAGES, [...messageState.value, message])
                return message
            })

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
            <div className="row p-1 m-0" style={{height: '100%'}}>
                <div className=" col-8 px-0">
                    <InputMessageBox sendTextMessage={sendTextMessage}
                                     value={message} setValue={setMessage}/>
                </div>
                <div className="col-4 px-0 footer__toolbar">
                    <CallButton/>
                    <ScreenRecorderButton/>
                    <SendScreenshotButton/>
                    <SendEmojiButton onClick={onClickEmojiButton}/>
                    {visibleFileIcon && <SendFileButton/>}
                    {!visibleFileIcon && <SendTextButton onClick={sendTextMessage}/>}
                </div>
            </div>
        </div>
    </React.Fragment>
}

export default ChatFooterContainer;
