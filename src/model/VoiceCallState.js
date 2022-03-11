class VoiceCallState {

    constructor() {
        this.state = null
        this.startTime = null
    }

    get allowMakeCall() {
        return this.state == null ||
            this.state === CallStateCodes.START_CALL ||
            this.state === CallStateCodes.WAITING_CALL ||
            this.state === CallStateCodes.ACCEPTED_CALL ||
            this.state === CallStateCodes.CALLING
    }
}

const CallStateCodes = {
    START_CALL: 'REQUEST',
    REJECTED_CALL: 'REJECTED',
    WAITING_CALL: 'WAITING',
    ACCEPTED_CALL: 'ACCEPTED',
    CALLING: 'CALLING',
    END_CALL: 'END_CALL',
}
export default VoiceCallState
export {
    CallStateCodes
}