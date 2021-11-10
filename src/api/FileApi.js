import XhrRequest from "../util/XhrRequest";
import ApplicationConfig from "../util/ApplicationConfig";
import EventDispatcher from "../util/EventDispatcher";
import ApplicationEvent from "../model/ApplicationEvent";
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
                EventDispatcher.dispatchEvent(
                    ApplicationEvent.buildEvent(ChatApplicationEvents.SEND_FILE, {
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
