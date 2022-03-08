import {toast} from "react-toastify";
const NotificationTypes={
    error:'error' ,
    success:'success' ,
    warn:'warn' ,
    info:'info' ,
}
function notify(message, type = NotificationTypes.info) {
    switch (type) {
        case NotificationTypes.error:
            toast.error(message)
            break
        case NotificationTypes.success:
            toast.success(message)
            break
        case NotificationTypes.warn:
            toast.warn(message)
            break
        default:
            toast.info(message)
    }
}

export default notify
export {
    NotificationTypes
}