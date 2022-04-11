import {EventTypes, MessageHeaders} from "../model";
import EventDispatcher from "./EventDispatcher";
import MimeTypes from "../model/MimeTypes";
import ApplicationConfig from "./ApplicationConfig";
import notify from "./notify";
import UserDetailsHolder from "./UserDetailsHolder";

class XhrRequest {
    static GET(path, headers, dispatchError) {
        return sendRequest(path, 'GET', {}, headers, dispatchError);
    }

    static POST(path, data, headers, dispatchError) {
        return sendRequest(path, 'POST', data, headers, dispatchError);
    }
}

function sendRequest(path, method, data, headers = {}, dispatchError = true) {
    let url = path.startsWith("/") ?  `${ApplicationConfig.serverUrl}${path}` : path

    let fetchOptions = {
        credentials: "same-origin",
        method: method,
        headers
    }
    addAuthorizationHeader(headers)
    if (method === 'POST' && data) {
        let contentType = headers[MessageHeaders.CONTENT_TYPE] || '';
        fetchOptions.body = (contentType === MimeTypes.APPLICATION_JSON) ?
            JSON.stringify(data) : data
    }
    console.debug("send request to url [", url, "] , method [", method, "] , options >> ", fetchOptions)
    return fetch(url, fetchOptions).then(response => {
        console.debug("url [", url, "] ,response >> ", response)
        if(!response || !response.status){
            return response
        }
        if (response.ok &&  response.status===200) {
            const contentType = response.headers.get(MessageHeaders.CONTENT_TYPE);
            return (contentType && contentType.toLowerCase().indexOf(MimeTypes.APPLICATION_JSON) !== -1) ?
                response.json()
                : response
        }else if(response.status===401){
            return response.json()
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
        console.error("server error >> ",e)
        EventDispatcher.dispatchEvent(EventTypes.SERVER_EXCEPTION,
            {blocking:false, errorMessage:'network error'});
        throw  e
    })
}
function addAuthorizationHeader(header) {
    if(!header.hasOwnProperty('Authorization')){
        let accessToken = UserDetailsHolder.getAccessToken();
        header["Authorization"]= `bearer ${accessToken}`;
    }
}

function dispatchErrors(errors) {
    let {blocking, message: errorMessage} = errors[0];
    window.log('response.errors >> ', 'blocking [ ', blocking, ' ] ; ', ' messages = ', errorMessage)

    EventDispatcher.dispatchEvent(EventTypes.SERVER_EXCEPTION,
        {blocking, errorMessage});
}

export default XhrRequest
