import {useEffect, useState} from "react";
import ChatService from "../../../services/ChatService";
import InputMessageBox from './InputMessageBox'
import ScreenRecorderButton from "./ScreenRecorderButton";
import SendScreenshotButton from "./SendScreenshotButton";
import SendFileButton from './SendFileButton'
import SendTextButton from './SendTextButton'
import SendEmojiButton from "./SendEmojiButton";
import ChatApplicationEvents from "../../../model/EventTypes";
import useCustomEvent from "../../../states/useCustomEvent";


const sendMessage = (messageType, payload) => {
    window.chatManager.buildAndSendMessage(messageType, payload)
        .then((message) => {
            console.log("send message >> ", message)
            ChatService.getMessageState().next(message)
        });
}

function ChatFooterContainer() {
    let [visibleFileIcon, setVisibleFileIcon] = useState(true)
    let [message, setMessage] = useState("")

    const sendTextMessage = () => {
        let textMessage = message.trim()
        if (textMessage) {
            ChatService.sendTextMessage(textMessage)
            setMessage("")
        }
    }

    useEffect(() => setVisibleFileIcon(message === ''), [message])

    useCustomEvent(ChatApplicationEvents.SEND_FILE, [], message => ChatService.sendFileMessage(message.detail))

    return <div className="chat-box-footer">
        <div className="row m-0" style={{height: '100%'}}>
            <div className="col-9 px-1">
                <InputMessageBox sendTextMessage={sendTextMessage}
                                 value={message} setValue={setMessage}/>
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
