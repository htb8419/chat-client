import {fromEvent} from "rxjs";
import UserDetailsHolder from "../utils/UserDetailsHolder";
import {useHistory} from "react-router-dom";
import {useEffect} from "react";

function Home() {
    let history = useHistory();
    useEffect(()=>{
        let subscription=fromEvent(window, 'message').subscribe((event) => {
            window.log('window.onmessage >> ', {event},' @ ',new Date())
            let {eventType} = event.data
            if (eventType === 'CONNECT') {

                let {accessToken,extraUserInfo} = event.data
                accessToken=null
                if (accessToken) {
                    let userDetails = UserDetailsHolder.buildUserDetails(accessToken,extraUserInfo)
                    UserDetailsHolder.setUserDetails(userDetails)
                    history.push( "/chat")
                }else{
                    history.push("/signup")
                }
            }
        })
        return ()=>{
            subscription.unsubscribe()
        }
    })

    return <div>
         home page
    </div>
}

export default Home
