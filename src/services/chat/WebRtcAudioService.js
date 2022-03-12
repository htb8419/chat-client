import {CallStateCodes} from "../../model/VoiceCallState";
import {getSharedStateValue} from "../../states/sharedState";
import {SubjectTypes} from "../../model";

class WebRtcAudioService {

    static allowMakeCall() {
        let voiceCallState = getSharedStateValue(SubjectTypes.VOICE_CALL)
        let state = voiceCallState.state;
        console.debug('current voiceCallState > ', state)
        return CallStateCodes.IDLE === state ||
            CallStateCodes.REJECTED === state
    }
}

export default WebRtcAudioService