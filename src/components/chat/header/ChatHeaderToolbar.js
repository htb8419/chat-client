import React, {useRef} from "react";
import EventDispatcher from "../../../utils/EventDispatcher";
import {EventTypes} from "../../../model";

function ChatHeaderToolbar() {
    let helpEl = useRef(null)
    return <div className="chat-header-toolbars col-2 px-3">
                    <span className="fal fa-window-minimize fa-1x" style={{display: 'none'}}
                          title="minimize">
                    </span>
        <span className="fal fa-window-maximize fa-1x" style={{display: 'none'}}
              title="maximize">
                    </span>

        <i className="fal fa-question-circle fa-mid"
           onClick={() => helpEl && helpEl.current.click()}
        />
        <i onClick={() => EventDispatcher.dispatchEvent(EventTypes.CLOSE_APP)} className="fal fa-times fa-mid"
           title="close"/>
        <a hidden href="https://hd.demisco.com/tutorials/client/index.html" ref={helpEl} target="_blank">help</a>
    </div>
}

export default ChatHeaderToolbar
