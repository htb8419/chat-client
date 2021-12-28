import {fromEvent} from "rxjs";
import UserDetailsHolder from "../utils/UserDetailsHolder";
import {useHistory} from "react-router-dom";
import {useEffect} from "react";
import XhrRequest from "../utils/XhrRequest";
import MimeTypes from "../model/MimeTypes";
import {MessageHeaders} from "../model";

function Home() {
    let history = useHistory();
    useEffect(() => {
        let subscription = fromEvent(window, 'message').subscribe((event) => {
            window.log('window.onmessage >> ', event.data, ' @ ', new Date())
            let {eventType} = event.data
            if (eventType === 'CONNECT') {
                let {userDetail} = event.data
                if (userDetail && userDetail.accessToken) {
                    let headers = {
                        "Authorization": `bearer ${userDetail.accessToken}`,
                        [MessageHeaders.CONTENT_TYPE]: MimeTypes.APPLICATION_JSON
                    }
                    XhrRequest.GET("http://127.0.0.1:9000/me", headers, false).then(() => {
                        let {accessToken, extraUserInfo} = userDetail
                        let userDetails = UserDetailsHolder.buildUserDetails(accessToken, extraUserInfo)
                        UserDetailsHolder.setUserDetails(userDetails)
                        history.push("/chat")
                    })
                } else {
                    history.push("/signup")
                }
            }
        })
        return () => {
            subscription.unsubscribe()
        }
    }, [])

    return <div>
        Home
    </div>
}

export default Home
