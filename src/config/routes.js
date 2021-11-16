import React from 'react'
import DefaultLayout from "../components/layout/DefaultLayout";

let ChatClientUI = React.lazy(() => import("../pages/ChatClientUI"))
let Signup = React.lazy(() => import("../pages/Signup"))
//

const MAIN_ROUTES = [
    {path: '/signup', component: Signup},
    {path: '/chat', component: ChatClientUI}
];

const Layout = (props) => <DefaultLayout {...props} mainRoutes={MAIN_ROUTES}/>;

const APP_ROUTES = [
    {path: '/signup', component: Signup},
    {path: '/404', component: null},
    {path: '/', exact: false, component: null}
];

export default APP_ROUTES;
