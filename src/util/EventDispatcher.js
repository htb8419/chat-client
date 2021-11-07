class EventDispatcher {
    static dispatchEvent(event) {
        log('dispatchEvent >>> eventType [', event.type, '], detail [', event.detail, ']')
        window.dispatchEvent(event);
    }

    static registerEventListener(eventType, processFunc) {
        window.addEventListener(eventType, e => {
            processFunc(e.detail, e)
        });
    }
}

export default EventDispatcher;
