import React, {useEffect, useState} from "react";
import ApplicationConfig from "../../../utils/ApplicationConfig";
import XhrRequest from "../../../utils/XhrRequest";

function OnlineAgentList() {
    let [agentList, setAgentList] = useState([])
    useEffect(() => {
        console.log('send request >> /onlineAgents')
        const ONLINE_AGENT_URL = `${ApplicationConfig.serverUrl}/onlineAgents`;

        XhrRequest.GET(ONLINE_AGENT_URL).then(onlineAgents => {
            if (onlineAgents && onlineAgents.length > 0) {
                setAgentList(onlineAgents)
            }
        }).catch(ex => {
            console.log('error on request >> /onlineAgents')
            console.error("exception server ", ex)
            /* EventDispatcher.dispatchEvent(ApplicationEvent.buildEvent(EventTypes.SERVER_EXCEPTION,
                 {
                     errorMessage: 'service is unavailable'
                 }))*/
        })
    }, [])

    return <div className="online-agent-list">
        {
            agentList.map(({nickname, image}, index) => (
                <img key={index} src={image} title={nickname}
                     className={`agent-profile-image ${index > 0 ? 'overlap-image' : ''}`} alt="profile"/>
            ))
        }
    </div>
}

export default OnlineAgentList
