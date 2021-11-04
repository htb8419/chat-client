import React from 'react';
import {SwitchRouter} from '../index'

function DefaultLayout({mainRoutes, history}) {
    return <main>
        <div>
            <SwitchRouter routes={mainRoutes}/>
        </div>
    </main>
}

export default DefaultLayout
