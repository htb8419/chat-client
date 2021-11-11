import React from "react";

function ChatHeaderToolbar() {
    return <div className="chat-header-toolbars col-2 px-3">
                    <span className="fal fa-window-minimize fa-1x" style={{display: 'none'}}
                          title="minimize">
                    </span>
        <span className="fal fa-window-maximize fa-1x" style={{display: 'none'}}
              title="maximize">
                    </span>

        <i className="fal fa-question-circle fa-mid"
           onClick={() => document.querySelector('#help-link').click()}
           />
        <i className="fal fa-times fa-mid" title="close"/>
    </div>
}
export default ChatHeaderToolbar
