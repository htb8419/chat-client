function ChatFooter() {
    return <div className="chat-box-footer col">
        <div className="row m-0" style={{height: '100%'}}>
            <div className="col-9 px-1">
                        <textarea className="chat-input-message" id="chatSend" name="chat_message"
                                  placeholder="پیامی ارسال کنید ...">
                        </textarea>
            </div>
            <div className="col-3 p-1">
                <div className="row m-0" style={{justifyContent: 'flex-end'}}>

                    <i className="col-auto p-0 fal fa-video fa-mid" id="screen-recording" title="screen recording"/>
                    <i className="col-auto p-0 fal fa-camera fa-mid" id="screenshot-icon" title="take screenshot"/>
                    <i className="col-auto p-0 fal fa-smile fa-mid" id="add-emoji-icon" title="add emoji"/>

                    <i className="col-auto p-0 fal fa-paperclip fa-mid" id="send-file-message-icon"
                       title="send file"/>
                    <i className="col-auto p-0 fal fa-paper-plane fa-mid" id="send-text-message-icon"
                       style={{display: 'none'}}
                       title="send text"/>
                </div>
            </div>
        </div>
    </div>
}

export default ChatFooter;
