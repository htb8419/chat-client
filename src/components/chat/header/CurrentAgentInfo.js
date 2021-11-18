import React from "react";

function CurrentAgentInfo({agent}) {
    let {agentNickname, agentImage} = agent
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
                            ( online )
                        </span>
                </div>
            </div>
        </div>
    </div>
}

export default CurrentAgentInfo
