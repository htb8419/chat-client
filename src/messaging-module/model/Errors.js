class Error {
    constructor(code, message, blocker = true) {
        this.errorCode = code
        this.message = message
        this.blocker = blocker
    }
}

const Errors = {
    INVALID_ACCESS_TOKEN: new Error('INVALID_ACCESS_TOKEN', 'توکن کاربر نامعتبر است.'),
    NETWORK_ERROR: new Error('NETWORK_CONNECTION_ERROR', 'خطا در اتصال به سرویس پیام رسان')
}

export default Errors