class EventDispatcher {
    static dispatchEvent(event) {
        window.log('dispatchEvent >>> eventType [', event.type, '], detail [', event.detail, ']')
        window.dispatchEvent(event);
    }

    static registerEventListener(eventType, processFunc) {
        window.addEventListener(eventType, e => {
            processFunc(e.detail, e)
        });
    }
}
function publishEvent() {

}
export default EventDispatcher;
