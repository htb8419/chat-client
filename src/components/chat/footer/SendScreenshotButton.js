import takeScreenshot from "../../../utils/ScreenShot";

function SendScreenshotButton() {
    const clickHandler=()=>{
        takeScreenshot(() => {
            window.parent.postMessage({eventType: 'chatWidget_hideChatClient'}, '*');
        }).then((file) => {
            window.chatService.uploadFile(file)
            window.parent.postMessage({eventType: 'chatWidget_showChatClient'}, '*');
        })
    }
    return <i onClick={clickHandler} className="col-auto fal fa-camera fa-mid" title="take screenshot"/>
}

export default SendScreenshotButton
