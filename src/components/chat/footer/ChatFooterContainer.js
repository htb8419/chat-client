import {useEffect, useState} from "react";
import ChatService from "../../../services/ChatService";
import InputMessageBox from './InputMessageBox'
import ScreenRecorderButton from "./ScreenRecorderButton";
import SendScreenshotButton from "./SendScreenshotButton";
import SendFileButton from './SendFileButton'
import SendTextButton from './SendTextButton'
import SendEmojiButton from "./SendEmojiButton";
import ChatApplicationEvents from "../../../model/EventTypes";
import EventDispatcher from "../../../util/EventDispatcher";
import {useSharedState} from "../../../states/sharedState";
import SubjectTypes from "../../../model/SubjectTypes";


function ChatFooterContainer() {
    let [visibleFileIcon, setVisibleFileIcon] = useState(true)
    let [message, setMessage] = useState("")
    let [,setVisibleEmojiContainer] = useSharedState(SubjectTypes.VISIBLE_EMOJI_CONTAINER, false)

    const sendTextMessage = () => {
        let textMessage = message.trim()
        if (textMessage) {
            setMessage("")
            setVisibleEmojiContainer(false)
            ChatService.sendTextMessage(textMessage)
        }
    }

    useEffect(() => setVisibleFileIcon(message === ''), [message])
    useEffect(() => {
        EventDispatcher.registerEventListener(ChatApplicationEvents.SEND_FILE, ChatService.sendFileMessage)
    }, [])
    const keyPressHandler = (event) => {
        if(event.code==="Escape"){
            setVisibleEmojiContainer(false)
        }
    }

    return <div className="chat-box-footer" onKeyDown={keyPressHandler}>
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
                    {visibleFileIcon && <SendFileButton/>}
                    {!visibleFileIcon && <SendTextButton onClick={sendTextMessage}/>}
                </div>
            </div>
        </div>
    </div>
}


export default ChatFooterContainer;
