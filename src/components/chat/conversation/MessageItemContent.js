import React, {useRef} from "react";
import {MessageUtil} from "../../../messaging-module/util";
import TextMessageContent from "./TextMessageContent";
import FileMessageContent from "./FileMessageContent";
import FileDownloader from "./FileDownloader";

const MessageItemContent = ({message}) => {
    let isTextMessage = message.isTextMessage();
    let downloadFormRef = useRef(null)
    if (isTextMessage) {
        return <div className="row">
            <TextMessageContent textMessage={message.payload}/>
        </div>
    }
    return <React.Fragment>
        <div className="row" style={{cursor: 'pointer'}} onClick={() => downloadFormRef.current && downloadFormRef.current.submit()}>
            <FileMessageContent fileName={message.headers.fileName}/>
            <FileDownloader formRef={downloadFormRef} fileId={message.payload}/>
        </div>
    </React.Fragment>


}

export default MessageItemContent
