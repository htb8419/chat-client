import XhrRequest from "../util/XhrRequest";
import ApplicationConfig from "../util/ApplicationConfig";
import EventDispatcher from "../util/EventDispatcher";
import ApplicationEvent from "../model/ApplicationEvent";
import ChatApplicationEvents from "../model/EventTypes";

class FileApi {
    static upload = (file) => {
        if (!file) {
            console.error("selected file is undefined")
            return;
        }
        let data = new FormData()
        data.append('file', file)
        const {name: fileName, size: fileSize, type: fileMimeType} = file;

        XhrRequest.POST(ApplicationConfig.fileEndpoint, data).then(fileId => {
                EventDispatcher.dispatchEvent(ApplicationEvent.buildEvent(ChatApplicationEvents.SEND_FILE, {
                    fileId,
                    fileName,
                    fileSize,
                    fileMimeType
                }))
            }
        ).catch(error => console.log('server error >> ', error));
    }

}


export default FileApi
