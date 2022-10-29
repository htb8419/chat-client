import React from "react";

function OnlineAgentList({onlineAgents}) {
    console.log('onlineAgents] >>> ',onlineAgents[0])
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
