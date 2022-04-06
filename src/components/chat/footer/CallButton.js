import {memo} from "react";
import {SubjectTypes, UserPresenceState} from "../../../model";
import {getSharedStateValue, useSharedState} from "../../../states/sharedState";
import {notify} from "../../../utils";
import I18nMessages from "../../../utils/I18nMessages";
import {NotificationTypes} from "../../../utils/notify";
import WebRtcAudioService from "../../../services/chat/WebRtcAudioService";

function CallButton() {

    const callEnabled = true
    let [agentPresenceState] = useSharedState(SubjectTypes.PEER_PRESENCE_STATUS,{});
    const handleClick = () => {
        if (!WebRtcAudioService.allowMakeCall()) {
            return;
        }

        if (agentPresenceState && agentPresenceState === UserPresenceState.BUSY) {
            notify(I18nMessages.Warn.agentIsBusy, NotificationTypes.warn)
        } else if (callEnabled) {
            window.chatService.startVoiceCall()
        }
    }
    return <i onClick={handleClick} className="col-auto fal fa-phone fa-mid" title="call" hidden={false}/>
}

export default memo(CallButton)
