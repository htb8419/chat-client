import {memo} from "react";
import {SubjectTypes, UserPresenceState} from "../../../model";
import {getSharedStateValue} from "../../../states/sharedState";
import {notify} from "../../../utils";
import I18nMessages from "../../../utils/I18nMessages";
import {NotificationTypes} from "../../../utils/notify";
import WebRtcAudioService from "../../../services/chat/WebRtcAudioService";

function CallButton() {

    const callEnabled = true
    const handleClick = () => {
        if (!WebRtcAudioService.allowMakeCall()) {
            return;
        }
        let presenceStatus = getSharedStateValue(SubjectTypes.PEER_PRESENCE_STATUS)

        if (presenceStatus && presenceStatus === UserPresenceState.BUSY) {
            notify(I18nMessages.Warn.agentIsBusy, NotificationTypes.warn)
        } else if (callEnabled) {
            window.chatService.startVoiceCall()
        }
    }
    return <i onClick={handleClick} className="col-auto fal fa-phone fa-mid" title="call"/>
}

export default memo(CallButton)
