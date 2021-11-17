import React, {memo} from "react";
import {useSharedState} from "../../../states/sharedState";
import {SubjectTypes} from "../../../model";
import ConnectionStates from "../../../model/ConnectionStates";

const STATE_FA = {
    CONNECTING: 'connecting',
    CONNECTED: 'connected',
    DISCONNECTED: 'disconnect'
}

function ConnectionState() {
    let [connectionState] = useSharedState(SubjectTypes.CONNECTION_STATE, null, true)

    if (!connectionState) {
        return null
    }

    let {state,tryCount}=connectionState
    let dots='.';
    if(state===ConnectionStates.CONNECTING){
        for(let i=0;i<tryCount;i++){
            dots+='.'
        }
    }
    return <div className="row connectionState">
        {STATE_FA[state]+' '+dots}
    </div>
}

export default memo(ConnectionState)
