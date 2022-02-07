import {memo} from "react";
import {EventTypes, SubjectTypes} from "../../../model";
import EventDispatcher from "../../../utils/EventDispatcher";
import {getSharedStateValue} from "../../../states/sharedState";
import {notify} from "../../../utils";

function ScreenRecorderButton() {
    const callEnabled = false
    const handleClick = () => {
        let presenceStatus = getSharedStateValue(SubjectTypes.PEER_PRESENCE_STATUS)
        if (presenceStatus && presenceStatus === 'BUSY') {
            notify('agent is calling', 'warn')
        } else if (callEnabled) {
            EventDispatcher.dispatchEvent(EventTypes.START_VOICE_CALL)
        }
    }
    return <i onClick={handleClick} className="col-auto fal fa-phone fa-mid" title="call"/>
}

export default memo(ScreenRecorderButton)
