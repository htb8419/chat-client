import React, {Suspense} from "react";
import {SwitchRouter} from './components'
import appRoutes from './config/routes'
import {BrowserRouter} from 'react-router-dom';

const ApplicationContext = React.createContext({theme: {color: 'blue'}})

function SuspenseFallback() {
    return <div>why!!!</div>
}

function App() {

    return <Suspense fallback={<SuspenseFallback/>}>
        <ApplicationContext.Provider  value={null}>
            <BrowserRouter>
                <SwitchRouter routes={appRoutes}/>
            </BrowserRouter>
        </ApplicationContext.Provider>
    </Suspense>
}

export default App;
