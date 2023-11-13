import {memo} from "react";
import {MessagingEnums} from '@dms-im/messaging-service'
import {SubjectTypes} from "../../../model";
import {useSharedState} from "../../../states/sharedState";
import {notify} from "../../../utils";
import I18nMessages from "../../../utils/I18nMessages";
import {NotificationTypes} from "../../../utils/notify";


function CallButton() {

    const callEnabled = true
    let [agentPresenceState] = useSharedState(SubjectTypes.PEER_PRESENCE_STATUS,{});
    const handleClick = () => {
        window.chatApplication.voiceCall()
        if (agentPresenceState && agentPresenceState === MessagingEnums.UserPresenceState.BUSY) {
            notify(I18nMessages.Warn.agentIsBusy, NotificationTypes.warn)
        } else if (callEnabled) {
            //window.chatApplication.voiceCall()
        }
    }
    return <i onClick={handleClick} className="col-auto fal fa-phone fa-mid" title="call" hidden={false}/>
}

export default memo(CallButton)
