import {EventTypes, MessageHeaders} from "../model";
import EventDispatcher from "./EventDispatcher";
import MimeTypes from "../model/MimeTypes";
import ApplicationConfig from "./ApplicationConfig";
import notify from "./notify";

class XhrRequest {
    static GET(path, headers, dispatchError) {
        return sendRequest(path, 'GET', {}, headers, dispatchError);
    }

    static POST(path, data, headers, dispatchError) {
        return sendRequest(path, 'POST', data, headers, dispatchError);
    }
}

function sendRequest(path, method, data, headers = {}, dispatchError = true) {
    try {
        //let accessToken = UserDetailsHolder.getAccessToken();
        //headers["Authorization"] = `bearer ${accessToken}`
    } catch (ignored) {
    }
    let url = path.startsWith("/") ?  `${ApplicationConfig.serverUrl}${path}` : path
    let fetchOptions = {
        credentials: "include",
        method: method,
        headers
    }

    if (method === 'POST' && data) {
        let contentType = headers[MessageHeaders.CONTENT_TYPE] || '';
        fetchOptions.body = (contentType === MimeTypes.APPLICATION_JSON) ?
            JSON.stringify(data) : data
    }
    console.log("fetch from url [", url, "] , method [", method, "] , options >> ", fetchOptions)
    return fetch(url, fetchOptions).then(response => {
        console.debug("url [", url, "] ,response >> ", response)
        if (response.ok) {
            const contentType = response.headers.get(MessageHeaders.CONTENT_TYPE);
            return (contentType && contentType.toLowerCase().indexOf(MimeTypes.APPLICATION_JSON) !== -1) ?
                response.json()
                : response
        }
        // throw new Error('Something went wrong.');
    }).then((response) => {
        let {payload, errors} = response
        if (errors) {
            if (dispatchError) {
                dispatchErrors(errors)
            }
            throw errors
        }
        return payload ? payload : response;
    }).catch(e=>{
        EventDispatcher.dispatchEvent(EventTypes.SERVER_EXCEPTION,
            {blocking:false, errorMessage:'network error'});
    })
}

function dispatchErrors(errors) {
    let {blocking, message: errorMessage} = errors[0];
    window.log('response.errors >> ', 'blocking [ ', blocking, ' ] ; ', ' messages = ', errorMessage)

    EventDispatcher.dispatchEvent(EventTypes.SERVER_EXCEPTION,
        {blocking, errorMessage});
}

export default XhrRequest
