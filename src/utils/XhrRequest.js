import UserDetailsHolder from "./UserDetailsHolder";
import {EventTypes, MessageHeaders} from "../model";
import EventDispatcher from "./EventDispatcher";
import MimeTypes from "../model/MimeTypes";
import ApplicationConfig from "./ApplicationConfig";

class XhrRequest {
    static GET(url, headers, dispatchError) {
        return sendRequest(url, 'GET', {}, headers, dispatchError);
    }

    static POST(url, data, headers, dispatchError) {
        url=url.startsWith("http")?url: `${ApplicationConfig.serverUrl}${url}`
        return sendRequest(url, 'POST', data, headers, dispatchError);
    }
}

function sendRequest(url, method, data, headers = {}, dispatchError = true) {
    try {
        //let accessToken = UserDetailsHolder.getAccessToken();
        //headers["Authorization"] = `bearer ${accessToken}`
    } catch (ignored) {
    }

    let fetchOptions = {
        method: method,
        headers
    }

    if (method === 'POST' && data) {
        let contentType = headers[MessageHeaders.CONTENT_TYPE] || '';
        fetchOptions.body = (contentType === MimeTypes.APPLICATION_JSON) ?
            JSON.stringify(data) : data
    }
    console.log("fetch from url [",url,"] , method [",method,"] , options >> ",fetchOptions)
    return fetch(url, fetchOptions).then(response => {
        console.log("url [",url,"] ,response >> ",response)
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
    })
}

function dispatchErrors(errors) {
    let {blocking, message: errorMessage} = errors[0];
    window.log('response.errors >> ', 'blocking [ ', blocking, ' ] ; ', ' messages = ', errorMessage)

    EventDispatcher.dispatchEvent(EventTypes.SERVER_EXCEPTION,
        {blocking, errorMessage});
}

export default XhrRequest
