class Error {
    constructor(errorCode, message, blocking = true) {
        this.errorCode = errorCode
        this.message = message
        this.blocking = blocking
    }
}

export default Error