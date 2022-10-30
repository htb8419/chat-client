//import ApplicationConfig from "./ApplicationConfig";

class XhrRequest {
    static CONTENT_TYPE_HEADER_KEY = 'content-type'
    static APPLICATION_JSON = 'application/json'

    static GET(path, headers, dispatchError) {
        return sendRequest(path, 'GET', {}, headers, dispatchError);
    }

    static POST(path, data, headers, dispatchError) {
        return sendRequest(path, 'POST', data, headers, dispatchError);
    }
}

function sendRequest(path, method, data, headers = {}, dispatchError = true) {
    let url = path.startsWith("/") ? `${window.applicationConfig.serverUrl}${path}` : path

    let fetchOptions = {
        credentials: "include",
        method: method,
        headers
    }

    if (method === 'POST' && data) {
        let contentType = headers[XhrRequest.CONTENT_TYPE_HEADER_KEY] || '';
        fetchOptions.body = (contentType === XhrRequest.APPLICATION_JSON) ?
            JSON.stringify(data) : data
    }
    const abortController = new AbortController();
    const timeoutId = setTimeout(() => abortController.abort(), 5000);
    return fetch(url, {...fetchOptions,signal: abortController.signal }).then(response => {
        clearTimeout(timeoutId)
        if (!response || !response.status) {
            return response
        }
        if (response.ok && response.status === 200) {
            const contentType = response.headers.get(XhrRequest.CONTENT_TYPE_HEADER_KEY);
            return (contentType && contentType.toLowerCase().indexOf(XhrRequest.APPLICATION_JSON) !== -1) ?
                response.json()
                : response
        } else if (response.status === 401) {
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
    }).catch(e => {
        clearTimeout(timeoutId)
        console.error("server error >> ", e)
        /*EventDispatcher.dispatchEvent(EventTypes.SERVER_EXCEPTION,
            {blocking: false, errorMessage: 'network error'});*/
        throw  e
    })
}

function dispatchErrors(errors) {
    let {blocking, message: errorMessage} = errors[0];
    //EventDispatcher.dispatchEvent(EventTypes.SERVER_EXCEPTION, {blocking, errorMessage});
}

export default XhrRequest
