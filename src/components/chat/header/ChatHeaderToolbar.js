import React, {useRef} from "react";
import {useHistory} from "react-router-dom";

function ChatHeaderToolbar() {
    let helpEl = useRef(null)
    let history = useHistory()
    return <div className="chat-header-toolbars col-2 ">
                    <span className="fal fa-window-minimize fa-1x" style={{display: 'none'}}
                          title="minimize">
                    </span>
        <span className="fal fa-window-maximize fa-1x" style={{display: 'none'}}
              title="maximize">
                    </span>

        <i className="fal fa-question-circle fa-sm"
           onClick={() => helpEl && helpEl.current.click()}>
            <a hidden href="https://hd.demisco.com/tutorials/client/index.html" ref={helpEl} target="_blank">help</a>
        </i>
        <i onClick={() => history.push("/logout")}
           className="fal fa-times fa-mid"
           title="close"/>
    </div>
}

export default ChatHeaderToolbar
