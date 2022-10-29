
class EventDispatcher {
    static dispatchEvent(eventType, detail) {
        let customEvent = new CustomEvent(eventType, {detail})
        //window.log('dispatchEvent >>> customEvent [', customEvent.type, '], detail [', customEvent.detail, ']')
        window.dispatchEvent(customEvent);
    }

    static registerEventListener(eventType, processFunc) {
        window.addEventListener(eventType, e => {
            processFunc(e.detail, e)
        });
    }
}

export default EventDispatcher
