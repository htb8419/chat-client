import UserDetailsHolder from "../utils/UserDetailsHolder";
import {useHistory} from "react-router-dom";
import {useEffect} from "react";
import XhrRequest from "../utils/XhrRequest";
import postMessageToParent from "../utils/postMessageToParent";
import {WindowEvents} from "../model";
import translateErrors, {ERROR_MESSAGES} from "../utils/translateErrors";

function Home() {
    let history = useHistory();
    useEffect(() => {
        window.addEventListener('message', handleWindowMessages.bind(null, history))
    }, [])
    return <div>
        Home
    </div>
}

function handleWindowMessages(history, event) {
    window.log('window.onmessage >> ', event.data, ' @ ', new Date())
    let {eventType} = event.data
    if (eventType === 'CONNECT') {
        let {userDetail} = event.data
        if (userDetail && userDetail.accessToken) {
            let headers = {
                "Authorization": `bearer ${userDetail.accessToken}`
            }
            XhrRequest.GET("/me", headers, false).then(response => {
                if(response.ok &&  response.status===200) {
                    postMessageToParent(WindowEvents.SHOW_WINDOW)
                    let {accessToken, extraUserInfo} = userDetail
                    let userDetails = UserDetailsHolder.buildUserDetails(accessToken, extraUserInfo)
                    UserDetailsHolder.setUserDetails(userDetails)
                    history.push("/chat")
                }else {
                    postMessageToParent(WindowEvents.ERROR,{message:'invalid accessToken'})
                }
            }).catch(err=>{
                let errorMessage=translateErrors(ERROR_MESSAGES.internalServiceError)
                try {
                    errorMessage= err.message;

                }finally {
                    postMessageToParent(WindowEvents.ERROR,{message:errorMessage})
                }
            })
        } else {
            history.push("/signup")
        }
    }
}

export default Home
