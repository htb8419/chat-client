import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import ChatManager from './messaging/ChatManager'

import UserDetailsHolder from "./util/UserDetailsHolder"
import ErrorLogger from "./util/ErrorLogger"
import EventDispatcher from "./util/EventDispatcher";
import ChatApplicationEvents from "./model/EventTypes";
import ChatService from "./services/ChatService";

window.log = (process.env.PRODUCTION === 'true') ? console.info : (...args) => console.log(...args)
const log = window.log

window.chatWidget = null
window.addEventListener('error', ErrorLogger)

window.onmessage = (event) => {
    window.log('window.onmessage >> ', {event})
    let {eventType} = event.data
    if (eventType === 'CONNECT') {
        let {userDetail} = event.data
        if (userDetail) {
            window.location = "/chat"
            initializeChatEngine(userDetail)
        }
    }
}

function initializeChatEngine(userDetails) {
    UserDetailsHolder.setUserDetails(userDetails)
    let chatManager = new ChatManager();
    window.chatManager = chatManager
    chatManager.onSessionConnect()
    EventDispatcher.registerEventListener(ChatApplicationEvents.OPEN_CONVERSATION, ChatService.onOpenConversationEvent)


    ReactDOM.render(
        <React.StrictMode>
            <App/>
        </React.StrictMode>,
        document.getElementById('root')
    )
}

const testChatClient = () => {
    const testUser = {
        "username": "h.tayebi",
        "accessToken": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJhZGRpdGlvbmFsSW5mb3JtYXRpb24iOnsiUFJPRFVDVFMiOlsiUkFTQV9IQ1AiXSwiT1dORVJfSUQiOjEsIlNJRCI6InpxcjR6MWQ4biJ9LCJ1c2VyX25hbWUiOiJoLnRheWViaSIsImF1dGhvcml0aWVzIjpbIlJPTEVfQ1VTVE9NRVIiXSwianRpIjoiNDA4MTMxOTEtNTU1Ny00Y2NjLWJkODUtZTk2YThjOTE1MDQ5IiwiY2xpZW50X2lkIjoiZGVtaXNDbGllbnRJZCIsInNjb3BlIjpbImN1c3RvbWVyVXNlckluZm8iXX0.C_ugBfGkEnWsEZww8gkCSMph6YKka5BPIhpNIpXUIeArr-xB-077lkKoGSSaSKoXnLbIgRhBPzpp655XF0JH5VfxiKOHm3GxGGxqvmjutTun8vr9aUi-fNH8jqzgTZ7mpyHbrzrqh7aBuH19OB1tJl1mwqL55O-nK5riZ9jU4qOABAi7yfLPYfyGBNxxHk7UAtxeO2eRrGQeQhSEFhwnxmiIrJKG_6mTZp0ybkyVEw8snGNfgIv2_b0yPS9GPWYoRIYmlj5s6rznGrGxOkLhuGV8GnMzox3FFLwYsdvWurCK2iYLPwm4cDzRkaYqp_OdsmbPq-tG8UPgQUb01OkCLw",
        "userInfo": [{"key": "MainInsured-NationalCode", "value": 12245686}, {
            "key": "NationalCode",
            "value": 1224586999
        }, {"key": "Age", "value": 12}, {"key": "Weight", "value": 30}, {"key": "Height", "value": 140}, {
            "key": "path",
            "value": "https://hd.demisco.com/client/widget/demo.html"
        }],
        "claim": {
            "additionalInformation": {"PRODUCTS": ["RASA_HCP"], "OWNER_ID": 1, "SID": "zqr4z1d8n"},
            "user_name": "h.tayebi",
            "authorities": ["ROLE_CUSTOMER"],
            "jti": "40813191-5557-4ccc-bd85-e96a8c915049",
            "client_id": "demisClientId",
            "scope": ["customerUserInfo"]
        }
    }
    initializeChatEngine(testUser)
}
testChatClient();
