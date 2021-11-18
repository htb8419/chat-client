import React, {memo, useEffect, useState} from "react";
import {useSharedState} from "../../../states/sharedState";
import {SubjectTypes,ConnectionStates} from "../../../model";

const STATE_FA = {
    CONNECTING: 'در حال اتصال ',
    CONNECTED: 'متصل شد',
    DISCONNECTED: 'قطع اتصال'
}

function ConnectionState() {
    let [connectionState] = useSharedState(SubjectTypes.CONNECTION_STATE, null, true)
    let [hiddenEl, setHiddenEl] = useState(false)
    useEffect(() => {
        if (connectionState && connectionState.state === ConnectionStates.CONNECTED) {
            setTimeout(() => setHiddenEl(true), 2000)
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
    return <div className="row connectionState" hidden={hiddenEl}>
        {STATE_FA[state] + dots}
    </div>
}

export default memo(ConnectionState)
