import React from 'react'
import ReactDOM from 'react-dom'
import App from './App'
import ErrorLogger from "./utils/ErrorLogger"
import UserDetailsHolder from "./utils/UserDetailsHolder"

const log = (process.env.PRODUCTION === 'true') ? console.info : (...args) => console.log(...args)
window.log = log
window.addEventListener('error', ErrorLogger)
window.addEventListener('unload', () => {
    if (window.chatService) {
        window.chatService.disconnect()
    }
})

window.addEventListener('load', () => {
    const origSend = XMLHttpRequest.prototype.send
    XMLHttpRequest.prototype.send = function () {
        let accessToken = UserDetailsHolder.getAccessToken()
        this.setRequestHeader('Authorization', `bearer ${accessToken}`)
        origSend.apply(this, arguments)
    }
})
ReactDOM.render(
    <React.StrictMode>
        <App/>
    </React.StrictMode>,
    document.getElementById('root')
)
window.onresize=()=>{
    let innerHeight=window.innerHeight
    let innerWidth = window.innerWidth;
    console.debug(innerWidth+' * '+innerHeight)
    //let textarea=document.getElementById("#input-message")
    //textarea.value=innerWidth+' * '+innerHeight
}