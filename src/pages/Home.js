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

                let {userDetail} = event.data
                userDetail=null
                if (userDetail) {
                    window.location = "/chat"
                    UserDetailsHolder.setUserDetails(userDetail)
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
