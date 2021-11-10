import React from "react";
import UserAgentContainer from './UserAgentContainer'
import ChatHeaderToolbar from './ChatHeaderToolbar'
import ConnectionState from './ConnectionState'

function ChatHeaderContainer() {
    return <React.Fragment>
        <div className="chat-header col">
            <div className="row">
                <UserAgentContainer/>
                <ChatHeaderToolbar/>
            </div>
            <ConnectionState/>
        </div>
    </React.Fragment>
}

export default ChatHeaderContainer
