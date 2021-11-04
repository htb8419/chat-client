import React from "react"

function ChatHeader() {
    return <React.Fragment>
        <div className="chat-header col">
            <div className="row m-1">
                <div className="col-10 pt-2">
                    <div className="online-agent-list" style={{display: 'none'}}>
                    </div>
                    <div id="useragent-profile" style={{display: 'none'}}>
                        <div className="row" style={{alignItems: 'center'}}>
                            <div className="col-auto">
                                <img alt="profile" className="agent-profile-image" id="useragent-image"/>
                            </div>
                            <div className="col p-0">
                                <div className="row">
                                    <div className="online-agent-name col-12" id="useragent-name">

                                    </div>
                                    <div className="col-12">
                                        <span className="useragent-state" id="useragent-state">(آنلاین)</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="chat-header-toolbars col-2">
                    <span className="fal fa-window-minimize fa-1x" id="chat_box_minimize" style={{display: 'none'}}
                          title="minimize">
                    </span>
                    <span className="fal fa-window-maximize fa-1x" id="chat_fullscreen_loader" style={{display: 'none'}}
                          title="maximize">
                    </span>

                    <i className="fal fa-question-circle" onClick="document.querySelector('#help-link').click()"
                       style={{fontSize: '1.2em'}}/>
                    <i className="fal fa-times fa-mid" id="chat_box_close" title="close"/>
                </div>
                <div className="col-12" id="connection-state"
                     style={{color: '#F5F5F5',direction:'ltr',textAlign: 'center'}}/>
            </div>
        </div>
    </React.Fragment>
}

export default ChatHeader
