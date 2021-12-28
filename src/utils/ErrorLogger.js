import XhrRequest from "./XhrRequest";
import ApplicationConfig from "./ApplicationConfig";
import UserDetailsHolder from "./UserDetailsHolder";
import {MessageHeaders, MimeTypes} from '../model'
const getCustomerPageUrl = () => {
    try {
        return window.parent.location.href.substr(0, 255)
    } catch (ignored) {
        return null
    }
}
function log(event) {
    console.log("window.onerror >> ", event)


    try {
        let chatServiceUrl = ApplicationConfig.serverUrl
        let username = UserDetailsHolder.getUsername()
        let {customerPageUrl} = getCustomerPageUrl()
        let {filename, lineno, colno, message, error} = event;
        let stack = "";
        if (error) {
            message = error.message
            stack = error.stack
        }
        let errorInfo = {
            fileName: filename,
            lineNumber: lineno,
            columnNumber: colno,
            message,
            stack,
            details: {
                username,
                customerPageUrl,
                chatServiceUrl
            }
        }
        console.error("error info >> ", errorInfo)
        XhrRequest.POST("/error", errorInfo, {
            [MessageHeaders.CONTENT_TYPE]: MimeTypes.APPLICATION_JSON
        })
    } catch (e) {
        console.error("send error >> ", e)
    }
}

export default log;
