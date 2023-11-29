import ApplicationConfig from "../../../utils/ApplicationConfig";

const FileDownloader = ({formRef, fileId}) => {

    return <form ref={formRef} action={ApplicationConfig.fileEndpoint + "/"+fileId}
                 method="GET" hidden={true} target="_blank">
    </form>
}
export default FileDownloader
