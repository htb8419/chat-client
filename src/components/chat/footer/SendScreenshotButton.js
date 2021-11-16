import takeScreenshot from "../../../utils/ScreenShot";
import FileApi from "../../../api/FileApi";

function SendScreenshotButton() {
    const clickHandler=()=>{
        takeScreenshot(() => {
            window.parent.postMessage({eventType: 'chatWidget_hideChatClient'}, '*');
        }).then((file) => {
            window.chatService.uploadFile(file)
            window.parent.postMessage({eventType: 'chatWidget_showChatClient'}, '*');
        })
    }
    return <i onClick={clickHandler} className="col-auto p-0 fal fa-camera fa-mid" title="take screenshot"/>
}

export default SendScreenshotButton
