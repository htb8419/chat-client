import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import ErrorLogger from "./utils/ErrorLogger"

const log = (process.env.PRODUCTION === 'true') ? console.info : (...args) => console.log(...args)
window.log = log
window.addEventListener('error', ErrorLogger)
window.onunload=()=>{
    if(window.chatService){
        window.chatService.disconnect()
    }
}
ReactDOM.render(
    <React.StrictMode>
        <App/>
    </React.StrictMode>,
    document.getElementById('root')
)