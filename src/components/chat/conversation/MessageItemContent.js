import React, {useRef} from "react";
import TextMessageContent from "./TextMessageContent";
import FileMessageContent from "./FileMessageContent";
import FileDownloader from "./FileDownloader";

const MessageItemContent = ({message}) => {
    let downloadFormRef = useRef(null)
    let media = message.getMedia();
    if (media && media.length > 0) {
        let fileInfo = media[0]
        console.log('Present fileMessageItem >> ',fileInfo)
        return <React.Fragment>
            <div className="row" style={{cursor: 'pointer'}}
                 onClick={() => downloadFormRef.current && downloadFormRef.current.submit()}>
                <FileMessageContent fileName={fileInfo.fileName}/>
                <FileDownloader formRef={downloadFormRef} fileId={fileInfo.fileId}/>
            </div>
        </React.Fragment>
    }
    return <div className="row">
        <TextMessageContent key={message.getMessageId()} textMessage={message.getText()}/>
    </div>
}

export default MessageItemContent
