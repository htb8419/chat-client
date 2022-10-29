import {useEffect} from "react";
import {useHistory} from "react-router-dom";
import postMessageToParent from "../utils/postMessageToParent";
import {WindowEvents} from "../model";

function Home() {
    let history = useHistory();
    useEffect(() => {
        window.addEventListener('message', handleWindowMessages.bind(null, history))
    })
    return <div>
        Home
    </div>
}

function handleWindowMessages(history, event) {
    let {eventType} = event.data
    if (eventType === 'CONNECT') {
        let {userDetail} = event.data
        if (userDetail && userDetail.accessToken) {
            window.userDetail=userDetail
            history.push("/chat")
            postMessageToParent(WindowEvents.SHOW_WINDOW)
        } else {
            history.push("/signup")
        }
    }
}

export default Home
