import {XhrRequest} from "./index";

class FileUploader{
    static upload(file) {
        if (!file) {
            throw new Error("selected file is undefined")
        }
        let data = new FormData()
        data.append('file', file)
        let {name: fileName, size: fileSize, type: fileMimeType} = file
        if (!fileMimeType || fileMimeType === '') {
            fileMimeType = "text/plain"
        }
        return Promise.resolve({fileId:'testFileId', fileName, fileMimeType, fileSize})
      /*  return XhrRequest.POST("/file", data).then(fileId => {
            return {fileId, fileName, fileMimeType, fileSize}
        })*/
    }
}
export default FileUploader