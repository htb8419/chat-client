import React, {memo, useRef} from "react";
import FileApi from "../../../api/FileApi";

function SendFileButton() {
    let inputFileRef=useRef(null);

    const onSelectFile = (event) => {
        let {files} = event.target
        if (files && files.length > 0) {
            window.chatService.uploadFile(files[0])
        }
    }

    return <React.Fragment>
        <i onClick={()=>inputFileRef.current.click()} className="col-auto p-0 fal fa-paperclip fa-mid" title="send file"/>
        <input ref={inputFileRef} type="file" onChange={onSelectFile} hidden={true}/>
    </React.Fragment>
}

export default memo(SendFileButton)
