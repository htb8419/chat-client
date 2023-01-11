import React, {useRef} from "react";
import TextMessageContent from "./TextMessageContent";
import FileMessageContent from "./FileMessageContent";
import FileDownloader from "./FileDownloader";

const MessageItemContent = ({message}) => {
    let downloadFormRef = useRef(null)
    let {text,media,clientMessageId} = message;
    if (media && media.length > 0) {
        let fileInfo = media[0]
        return <React.Fragment>
            <div className="row" style={{cursor: 'pointer'}}
                 onClick={() => downloadFormRef.current && downloadFormRef.current.submit()}>
                <FileMessageContent fileName={fileInfo.fileName}/>
                <FileDownloader formRef={downloadFormRef} fileId={fileInfo.fileId}/>
            </div>
        </React.Fragment>
    }
    return <div className="row">
        <TextMessageContent key={clientMessageId} textMessage={text}/>
    </div>
}

export default MessageItemContent
