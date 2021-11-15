import XhrRequest from "../utils/XhrRequest";
import ApplicationConfig from "../utils/ApplicationConfig";
import EventDispatcher from "../utils/EventDispatcher";
import ApplicationEvent from "../model/ApplicationEventTypes";
import ChatApplicationEvents from "../model/EventTypes";

class FileApi {
    static upload = (file) => {
        if (!file) {
            throw new Error("selected file is undefined")
        }

        let data = new FormData()
        data.append('file', file)
        let {name: fileName, size: fileSize, type: fileMimeType} = file
        if(!fileMimeType || fileMimeType===''){
            fileMimeType="text/plain"
        }
        XhrRequest.POST(ApplicationConfig.fileEndpoint, data).then(fileId => {
                EventDispatcher.dispatchEvent(ChatApplicationEvents.SEND_FILE, {
                    fileId,
                    fileName,
                    fileSize,
                    fileMimeType
                })
            }
        ).catch(error => console.error('server error >> ', error));
    }

}


export default FileApi
