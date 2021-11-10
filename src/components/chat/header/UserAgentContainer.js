import React, {useEffect, useState} from "react";
import {fromEvent} from "rxjs";
import ChatApplicationEvents from "../../../model/EventTypes";
import CurrentAgentInfo from "./CurrentAgentInfo";
import OnlineAgentList from "./OnlineAgentList";

function UserAgentContainer() {
    let [currentAgent, setCurrentAgent] = useState(null)
    useEffect(() => {
        const subscription = fromEvent(window, ChatApplicationEvents.OPEN_CONVERSATION).subscribe(message => {
            setCurrentAgent(message.detail.payload)
        })
        return () => subscription.unsubscribe();
    }, []);

    return <div className="col-10 pt-2">
        {
            currentAgent ? <CurrentAgentInfo agent={currentAgent}/> :
                <OnlineAgentList/>
        }
    </div>
}

export default UserAgentContainer
