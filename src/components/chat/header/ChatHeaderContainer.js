import React from "react";
import UserAgentContainer from './UserAgentContainer'
import ChatHeaderToolbar from './ChatHeaderToolbar'
import ConnectionState from './ConnectionState'

function ChatHeaderContainer() {
    return <React.Fragment>
        <div className="chat-header">
            <div className="row align-content-center justify-content-around" style={{padding:'0 0.5rem'}}>
                <UserAgentContainer/>
                <ChatHeaderToolbar/>
            </div>
            <ConnectionState/>
        </div>
    </React.Fragment>
}

export default ChatHeaderContainer
