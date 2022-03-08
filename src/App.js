import React, {Suspense} from "react";
import {SwitchRouter} from './components'
import appRoutes from './config/routes'
import {BrowserRouter} from 'react-router-dom';
import {ToastContainer} from 'react-toastify';

import './assets/react-toastify.css';

const ApplicationContext = React.createContext({theme: {color: 'blue'}})

function SuspenseFallback() {
    return <div>Loading...</div>
}

function App() {
    console.log('process.env.PUBLIC_URL >>' ,process.env.PUBLIC_URL)
    return <Suspense fallback={<SuspenseFallback/>}>
        <ToastContainer position="top-right"
                        limit={1}
                        autoClose={10000}
                        hideProgressBar={false}
                        newestOnTop={true}
                        closeOnClick={true}
                        rtl={true}
                        pauseOnFocusLoss
                        draggable
                        pauseOnHover
                        theme={"dark"}/>
        <ApplicationContext.Provider value={null}>
            <BrowserRouter basename={"/client"}>
                <SwitchRouter routes={appRoutes}/>
            </BrowserRouter>
        </ApplicationContext.Provider>
    </Suspense>
}

export default App;
