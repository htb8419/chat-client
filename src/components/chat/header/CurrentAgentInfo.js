import React, {useEffect, useState} from "react";
import {EventTypes, SubjectTypes, UserPresenceState} from "../../../model";
import EventDispatcher from "../../../utils/EventDispatcher";
import {useSharedState} from "../../../states/sharedState";
import I18nMessages from "../../../utils/I18nMessages";

function CurrentAgentInfo({agent}) {
    let {agentNickname, agentImage} = agent
    let [typingState, setTypingState] = useState('-');
    let [agentPresenceState] = useSharedState(SubjectTypes.PEER_PRESENCE_STATUS, UserPresenceState.ONLINE, true);
    console.log('agentPresenceState >>>>>>>>>>>>> ', agentPresenceState)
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
                                typingState === 'TYPING' ? I18nMessages.Titles.typing_state
                                    : (agentPresenceState === UserPresenceState.BUSY ?
                                            I18nMessages.Titles.busy_state :
                                            I18nMessages.Titles.online_state
                                    )
                            }
                        </span>
                </div>
            </div>
        </div>
    </div>
}

export default CurrentAgentInfo
