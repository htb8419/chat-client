import Logger from "./Logger"

class CustomEventDispatcher {

    static dispatchEvent(eventType, detail) {
        let customEvent = new CustomEvent(eventType, {detail})
        Logger.debug('customEvent :', customEvent.type, '\n event.detail :', customEvent.detail)
        global.self.dispatchEvent(customEvent);
    }

    static registerEventListener(eventType, processFunc) {
        global.self.addEventListener(eventType, e => {
            processFunc(e)
        });
    }
}

export default CustomEventDispatcher