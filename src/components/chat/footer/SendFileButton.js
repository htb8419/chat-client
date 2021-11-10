import React from "react";
import FileApi from "../../../api/FileApi";

function SendFileButton({render}) {
    if (!render) {
        return null
    }
    let inputFileRef;
    const clickHandler=(e)=>{
        inputFileRef.click();
    }
    const onSelectFile = (event) => {
        let {files} = event.target
        if (files && files.length > 0) {
            FileApi.upload(files[0])
        }
    }

    return <React.Fragment>
        <i onClick={clickHandler} className="col-auto p-0 fal fa-paperclip fa-mid" title="send file"/>
        <input ref={(ref)=>inputFileRef=ref} type="file" onChange={onSelectFile} hidden={true}/>
    </React.Fragment>
}

export default SendFileButton
