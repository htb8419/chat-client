import React, {useEffect, useState} from "react";
import {EventTypes} from "../../../model";
import EventDispatcher from "../../../utils/EventDispatcher";

const UserState =  {
    ONLINE:'آنلاین',
    BUSY:'در حال گفتگو',
    TYPING:'در حال تایپ...',
}
function CurrentAgentInfo({agent}) {
    let {agentNickname, agentImage} = agent
    let [typingState, setTypingState] = useState('online');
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
                                typingState === 'TYPING' ? UserState.TYPING : UserState.ONLINE
                            }
                        </span>
                </div>
            </div>
        </div>
    </div>
}

export default CurrentAgentInfo
