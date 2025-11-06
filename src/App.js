import React, {Suspense} from "react";
import {SwitchRouter} from './components'
import appRoutes from './config/routes'
import {BrowserRouter} from 'react-router-dom';
import './assets/react-toastify.css';

const ApplicationContext = React.createContext({theme: {color: 'blue'}})

function SuspenseFallback() {
    return <div>Loading...</div>
}

function App() {
    console.log('process.env.PUBLIC_URL >>' ,process.env.PUBLIC_URL)
    console.log('process.env.REACT_APP_CHAT_SERVER >>' ,process.env.REACT_APP_CHAT_SERVER)
    return <Suspense fallback={<SuspenseFallback/>}>
        <ApplicationContext.Provider value={null}>
            <BrowserRouter basename={"/client"}>
                <SwitchRouter routes={appRoutes}/>
            </BrowserRouter>
        </ApplicationContext.Provider>
    </Suspense>
}

export default App;
