import React from 'react';
import {SwitchRouter} from '../index'

function DefaultLayout({mainRoutes, history}) {
    return <main>
        <SwitchRouter routes={mainRoutes}/>
    </main>
}

export default DefaultLayout
