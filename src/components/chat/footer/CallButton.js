import {memo} from "react";
import {SubjectTypes} from "../../../model";
import {getSharedStateValue} from "../../../states/sharedState";
import {notify} from "../../../utils";
import I18nMessages from "../../../utils/I18nMessages";
import {NotificationTypes} from "../../../utils/notify";

function ScreenRecorderButton() {
    const callEnabled = true
    const handleClick = () => {
        let presenceStatus = getSharedStateValue(SubjectTypes.PEER_PRESENCE_STATUS)

        if (presenceStatus && presenceStatus === 'BUSY') {
            notify(I18nMessages.Warn.agentIsBusy, NotificationTypes.warn)
        } else if (callEnabled) {
            window.chatService.startVoiceCall()
        }
    }
    return <i onClick={handleClick} className="col-auto fal fa-phone fa-mid" title="call"/>
}

export default memo(ScreenRecorderButton)
