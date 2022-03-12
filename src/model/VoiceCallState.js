class VoiceCallState {
    constructor() {
        this.state = CallStateCodes.FREE
        this.startTime = null
    }
}

const CallStateCodes = {
    IDLE: 'IDLE',
    WAITING: 'WAITING',
    CALLING: 'CALLING',
    REJECTED: 'REJECTED'
}
export default VoiceCallState
export {
    CallStateCodes
}