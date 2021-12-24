import XhrRequest from "./XhrRequest";
import ApplicationConfig from "./ApplicationConfig";
import UserDetailsHolder from "./UserDetailsHolder";
import {MessageHeaders,MimeTypes} from '../model'

function log(event) {
    console.log("window.onerror >> ",event)
    try {
        let customerHostUrl = sessionStorage.getItem("HOST_URL")
        let serverUrl = ApplicationConfig.serverUrl
        let currentUsername = getCurrentUsername();
        let errorInfo = {
            fileName: event.filename,
            lineNumber: event.lineno,
            columnNumber: event.colno,
            message: event.message,
            details: {
                currentUsername: currentUsername,
                customerHostUrl: customerHostUrl,
                serverUrl
            }
        }
        console.error("error info >> ", errorInfo)

        XhrRequest.POST("/error", errorInfo,{
            [MessageHeaders.CONTENT_TYPE]:MimeTypes.APPLICATION_JSON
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
    }
}

export default log;
