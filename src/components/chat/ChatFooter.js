import {useState} from "react";
import ChatService from "../../services/ChatService";

function ChatFooter() {
    let [visibleFileIcon, setVisibleFileIcon] = useState(true)
    const keyUpHandler = (e) => {
        if (!visibleFileIcon && e.target.value === '') {
            setVisibleFileIcon(true)
        } else {
            if (visibleFileIcon && e.target.value.length > 0) {
                setVisibleFileIcon(false)
            }
        }
    }

    return <div className="chat-box-footer col">
        <div className="row m-0" style={{height: '100%'}}>
            <div className="col-9 px-1">
                <InputMessageBox onKeyUp={keyUpHandler}/>
            </div>
            <div className="col-3 p-1">
                <div className="row m-0" style={{justifyContent: 'flex-end'}}>
                    <ScreenRecorder/>
                    <Screenshot/>
                    <SendEmoji/>
                    <SendFile render={visibleFileIcon}/>
                    <SendText render={!visibleFileIcon}/>
                </div>
            </div>
        </div>
    </div>
}

function InputMessageBox({onKeyUp}) {
    let [message, setMessage] = useState("")
    const onKeyPress = (event) => {
        if ((event.code === 'Enter' || event.code === 'NumpadEnter') && !event.shiftKey) {
            event.preventDefault()
            let textMessage = message.trim()
            if (message) {
                ChatService.sendTextMessage(textMessage)
                setMessage("")
            }
        }
    }
    return <textarea className="chat-input-message" id="chatSend" name="chat_message"
                     placeholder="پیامی ارسال کنید ..."
                     value={message}
                     onChange={(e) => setMessage(e.target.value)}
                     onKeyPress={onKeyPress}
                     onKeyUp={onKeyUp}>
    </textarea>
}

function ScreenRecorder() {
    return <i className="col-auto p-0 fal fa-video fa-mid" id="screen-recording" title="screen recording"/>
}

function Screenshot() {
    return <i className="col-auto p-0 fal fa-camera fa-mid" id="screenshot-icon" title="take screenshot"/>
}

function SendEmoji() {
    return <i className="col-auto p-0 fal fa-smile fa-mid" id="add-emoji-icon" title="add emoji"/>
}

function SendText({render}) {
    if (!render) {
        return null
    }
    return <i className="col-auto p-0 fal fa-paper-plane fa-mid" id="send-text-message-icon"
              title="send text"/>
}

function SendFile({render}) {
    if (!render) {
        return null
    }
    return <i className="col-auto p-0 fal fa-paperclip fa-mid" id="send-file-message-icon"
              title="send file"/>
}

export default ChatFooter;
