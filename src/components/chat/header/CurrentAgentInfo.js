import React, {useEffect, useState} from "react";
import {EventTypes, UserPresenceState} from "../../../model";
import EventDispatcher from "../../../utils/EventDispatcher";

function CurrentAgentInfo({agent}) {
    let {agentNickname, agentImage} = agent
    let [typingState, setTypingState] = useState('-');
    useEffect(() => {
        EventDispatcher.registerEventListener(EventTypes.TYPING_STATE, detail => {
            console.debug('typingState >> ', detail.payload)
            setTypingState(detail.payload.state)
        })
    }, [])
    return <div className="row" style={{alignItems: 'center'}}>
        <div className="col-auto">
            <img src={agentImage} alt="profile" className="agent-profile-image"/>
        </div>
        <div className="col pt-2 px-0">
            <div className="row">
                <div className="online-agent-name col-12">
                    {agentNickname}
                </div>
                <div className="col-12">
                        <span className="useragent-state">
                            {
                                typingState === 'TYPING' ? 'TYPING' : UserPresenceState.ONLINE
                            }
                        </span>
                </div>
            </div>
        </div>
    </div>
}

export default CurrentAgentInfo
