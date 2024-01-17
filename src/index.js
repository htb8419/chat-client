import React from 'react'
import { createRoot } from 'react-dom/client';
//import ReactDOM from 'react-dom'
import App from './App.js'
import ErrorLogger from "./utils/ErrorLogger.js"

const log = (process.env.PRODUCTION === 'true') ? console.info : (...args) => console.log(...args)
window.log = log
window.addEventListener('error', ErrorLogger)
window.addEventListener('load', () => {
    const origSend = XMLHttpRequest.prototype.send
    XMLHttpRequest.prototype.send = function () {
        try {
            console.debug(' XMLHttpRequest.send >> ')
            origSend.apply(this, arguments)
        } catch (ignored) {
        }
    }
})
document.title = 'v001';
const container = document.getElementById('root');
const root = createRoot(container); // createRoot(container!) if you use TypeScript
root.render(<App tab="home" />);