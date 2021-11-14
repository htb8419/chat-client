import {memo} from "react";

const FileMessageContent = ({fileName}) => {
    return <div className="py-2">
        <span className="fal fa-paperclip fa-mid"
              style={{verticalAlign: 'middle', padding: '0 0.2rem'}}>
        </span>
        <span className="msg-item-filename">
            {fileName}
        </span>
    </div>
}
export default memo(FileMessageContent)
