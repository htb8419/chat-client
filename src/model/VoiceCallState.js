class VoiceCallState {
    constructor() {
        this.state = CallStateCodes.FREE
        this.startTime = null
    }
}

const CallStateCodes = {
    FREE: 'FREE',
    REQUEST: 'REQUEST',
    WAITING: 'WAITING',
    CALLING: 'CALLING',
    REJECTED: 'REJECTED',
    END_CALL: 'END_CALL',
}
export default VoiceCallState
export {
    CallStateCodes
}