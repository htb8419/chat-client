import React, {Suspense} from "react";
import {SwitchRouter} from './components'
import appRoutes from './config/routes'
import {BrowserRouter} from 'react-router-dom';
import {ToastContainer} from 'react-toastify';

import './assets/react-toastify.css';

const ApplicationContext = React.createContext({theme: {color: 'blue'}})

function SuspenseFallback() {
    return <div>why!!!</div>
}

function App() {

    return <Suspense fallback={<SuspenseFallback/>}>
        <ToastContainer position="top-right"
                        limit={3}
                        autoClose={6000}
                        hideProgressBar={false}
                        newestOnTop={true}
                        closeOnClick={true}
                        rtl={true}
                        pauseOnFocusLoss
                        draggable
                        pauseOnHover
                        theme={"dark"}/>
        <ApplicationContext.Provider value={null}>
            <BrowserRouter>
                <SwitchRouter routes={appRoutes}/>
            </BrowserRouter>
        </ApplicationContext.Provider>
    </Suspense>
}

export default App;
