
import React, {Suspense} from "react";
import {SwitchRouter} from './components'
import appRoutes from './config/routes'
import {BrowserRouter} from 'react-router-dom';


function SuspenseFallback() {
    return <div>why!!!</div>
}

function App() {

    return <Suspense fallback={<SuspenseFallback/>}>
                <BrowserRouter>
                    <SwitchRouter routes={appRoutes}/>
                </BrowserRouter>
    </Suspense>
}

export default App;
