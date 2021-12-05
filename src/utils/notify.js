import {toast} from "react-toastify";

function notify(message, type = 'error') {
    switch (type) {
        case "error":
            toast.error(message)
            break
        case "success":
            toast.success(message)
            break
        case "warn":
            toast.warn(message)
            break
        default:
            toast(message)
    }
}

export default notify