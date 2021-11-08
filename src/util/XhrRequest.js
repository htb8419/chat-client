import UserDetailsHolder from "./UserDetailsHolder";
import ApplicationEvent, {ApplicationEventTypes} from "../model/ApplicationEvent";
import EventDispatcher from "./EventDispatcher";

class XhrRequest {
    static GET(url, headers, dispatchError) {
        return sendRequest(url, 'GET', {}, headers, dispatchError);
    }

    static POST(url, data, headers, dispatchError) {
        return sendRequest(url, 'POST', data, headers, dispatchError);
    }
}

function sendRequest(url, method, data, headers, dispatchError = true) {
    let accessToken = UserDetailsHolder.getAccessToken();
    let fetchOptions = {
        method: method,
        headers: {
            "Authorization": `bearer ${accessToken}`,
            ...headers
        }
    }
    if (method === 'POST' && data) {
        fetchOptions.body = data
    }
    return fetch(url, fetchOptions).then(response => {
        if (response.ok) {
            return response.json()
        }
        throw new Error('Something went wrong.');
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
    let applicationEvent = ApplicationEvent.buildEvent(
        ApplicationEventTypes.SERVER_EXCEPTION,
        {blocking, errorMessage});
    EventDispatcher.dispatchEvent(applicationEvent);
}

export default XhrRequest
