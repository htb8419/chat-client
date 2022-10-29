import React, {memo, useEffect, useState} from "react";
import {useSharedState} from "../../../states/sharedState";
import {ConnectionStates} from "../../../messaging-module/model";
import {SubjectTypes} from "../../../model";

const STATE_FA = {
    CONNECTING: 'در حال اتصال ',
    CONNECTED: 'متصل شد',
    DISCONNECTED: 'قطع اتصال'
}

function ConnectionState() {
    let [connectionState] = useSharedState(SubjectTypes.CONNECTION_STATE, null, true)
    let [hiddenEl, setHiddenEl] = useState(false)
    useEffect(() => {
        let timeoutId
        if (connectionState && connectionState.state === ConnectionStates.CONNECTED) {
            timeoutId=setTimeout(() => setHiddenEl(true), 2000)
        }
        return ()=>{
            if(timeoutId){
                window.clearTimeout(timeoutId)
            }
        }
    }, [connectionState])
    if (!connectionState) {
        return null
    }

    let {state, tryCount} = connectionState
    let dots = '';
    if (state === ConnectionStates.CONNECTING) {
        for (let i = 0; i < tryCount; i++) {
            dots += '.'
        }
    }
    return <div className="row connection-state" hidden={hiddenEl}>
        <div className="col-5" style={{textAlign: 'right'}}>{STATE_FA[state] + dots}</div>
    </div>
}

export default memo(ConnectionState)
