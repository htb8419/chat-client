import {screenShot,postMessageToParent} from "../../../utils"
import {WindowEvents} from "../../../model"

function SendScreenshotButton() {
    const clickHandler=()=>{
        window.communicationClient.playLocalMedia()
        /*screenShot(() => {
            postMessageToParent(WindowEvents.HIDE_WINDOW)
        }).then((file) => {
            postMessageToParent(WindowEvents.SHOW_WINDOW)
            window.chatApplication.sendFile(file)
        })*/
    }
    return <i onClick={clickHandler} className="col-auto fal fa-camera fa-mid" title="take screenshot"/>
}

export default SendScreenshotButton
