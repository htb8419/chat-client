import {memo} from "react";

function SendTextButton({onClick}) {
    return <i onClick={onClick} className="col-auto p-0 fal fa-paper-plane fa-mid"
              title="send text"/>
}

export default memo(SendTextButton)
