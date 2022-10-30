import React from "react";

function OnlineAgentList({onlineAgents}) {
    return <div className="online-agent-list">
        {
            onlineAgents.map(({nickname, image}, index) => (
                <img key={index+nickname} src={image} title={nickname}
                     className={`agent-profile-image ${index > 0 ? 'overlap-image' : ''}`} alt="profile"/>
            ))
        }
    </div>
}

export default OnlineAgentList
