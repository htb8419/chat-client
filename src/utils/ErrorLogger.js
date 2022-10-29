
const getCustomerPageUrl = () => {
    try {
        return window.parent.location.href.substr(0, 255)
    } catch (ignored) {
        return null
    }
}
function log(event) {
    console.log("window.onerror >> ", event)
    //todo
}

export default log;
