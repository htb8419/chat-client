import React from "react";
import {MessagingEnums} from '@dms-im/messaging-service'
import {SubjectTypes} from "../../../model";
import {useSharedState} from "../../../states/sharedState";
import I18nMessages from "../../../utils/I18nMessages";

function CurrentAgentInfo({agent}) {
    let {agentNickname, agentProfileImage} = agent
    let [agentPresenceState] = useSharedState(SubjectTypes.PEER_PRESENCE_STATUS, MessagingEnums.UserPresenceState.ONLINE, true);
    let [typingState,] = useSharedState(SubjectTypes.TYPING_STATE, 'STOP_TYPING', true);

    return <div className="row" style={{alignItems: 'center'}}>
        <div className="col-auto p-0" style={{textAlign:'center'}}>
            <img src={agentProfileImage} alt="profile" className="agent-profile-image"/>
        </div>
        <div className="col pt-2 px-0">
            <div className="row">
                <div className="online-agent-name col-12">
                    {agentNickname}
                </div>
                <div className="col-12">
                        <span className="useragent-state">
                            {
                                typingState === 'START_TYPING' ? I18nMessages.Titles.typing_state
                                    : (agentPresenceState === MessagingEnums.UserPresenceState.BUSY ?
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
