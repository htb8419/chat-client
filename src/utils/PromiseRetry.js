class PromiseRetry {
    constructor(action, options) {
        this.action = action;
        this.options = {...this.defaultOptions(), ...options}
        this.retries = 0
        this.lastTimeoutId = null;
        this.running = true
    }

    run = (...args) => {
        try {
            this.reset()
            this.running = true;
            return new Promise((resolve, reject) => {
                this.try(args, resolve, reject)
            }).then(this.handleSuccess)
        } catch (e) {
            this.running = false
            throw e
        }

    }
    try = (args, resolve, reject) => {
        let promise = this.action.apply(null, args)
        if (this.options.debug) {
            console.debug('PromiseRetry.try [ try-time=%s ]', new Date())
        }
        return promise
            .then(resolve)
            .catch(this.handleError.bind(this, args, resolve, reject))
    }

    handleSuccess = (result) => {
        this.running = false
        this.clear()
        return result
    }
    handleError = (args, resolve, reject, error) => {
        if (this.retries++ >= this.options.maxRetries) {
            this.running = false
            return reject(error)
        }
        let timeoutDuration = this.retryTimeout()
        if (this.options.debug) {
            console.debug('PromiseRetry.handleError [ maxRetries=%d, retries=%d, next-retry=%d ]',
                this.options.maxRetries, this.retries, timeoutDuration)
        }

        this.lastTimeoutId = setTimeout(() => this.try(args, resolve, reject), timeoutDuration)
    }
    reset = () => {
        this.retries = 0
    }
    clear = () => {
        if (this.lastTimeoutId) {
            clearTimeout(this.lastTimeoutId)
            this.retries = 0
        }
    }
    retryTimeout = () => {
        let {minTimeout, maxTimeout, exponentialFactor} = this.options;
        let random = (Math.random() + 1)
        let timeout = random * minTimeout * Math.pow(exponentialFactor, this.retries)
        return Math.min(timeout, maxTimeout)
    }
    isRunning = () => {
        return this.running
    }
    defaultOptions = () => {
        return {
            debug: false,
            maxRetries: 3,
            minTimeout: 2_000,
            maxTimeout: 30_000,
            exponentialFactor: 2
        }
    }

}

export default PromiseRetry