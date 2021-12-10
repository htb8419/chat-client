import UserDetailsHolder from "../../../utils/UserDetailsHolder";
import ApplicationConfig from "../../../utils/ApplicationConfig";

const FileDownloader = ({formRef, fileId}) => {
    let accessToken = UserDetailsHolder.getAccessToken();
    console.log('accessToken download form >> ',accessToken)
    return <form ref={formRef} action={ApplicationConfig.fileEndpoint + "/download"}
                 method="POST" hidden={true} target="_blank">
        <input type="text" name="fileId" value={fileId} readOnly={true}/>
        <input type="text" name="access_token" value={accessToken} readOnly={true}/>
    </form>
}
export default FileDownloader
