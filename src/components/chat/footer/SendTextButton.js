
function SendTextButton({render, onClick}) {
    if (!render) {
        return null
    }
    return <i onClick={onClick} className="col-auto p-0 fal fa-paper-plane fa-mid"
              title="send text"/>
}

export default SendTextButton
