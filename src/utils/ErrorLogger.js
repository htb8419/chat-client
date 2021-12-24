import XhrRequest from "./XhrRequest";
import ApplicationConfig from "./ApplicationConfig";
import UserDetailsHolder from "./UserDetailsHolder";
import {MessageHeaders, MimeTypes} from '../model'

function log(event) {
    console.log("window.onerror >> ", event)
    try {
        let customerHostUrl =getCustomerHostUrl()
        let serverUrl = ApplicationConfig.serverUrl
        let currentUsername = getCurrentUsername()
        let {filename,lineno,colno,message,error} = event;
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
                currentUsername: currentUsername,
                customerHostUrl: customerHostUrl,
                serverUrl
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

function getCurrentUsername() {
    try {
        return UserDetailsHolder.getUsername()
    } catch (e) {
        console.error(e)
        return 'undefined'
    }
}
function getCustomerHostUrl(){
    return  sessionStorage.getItem("HOST_URL")
}

export default log;
