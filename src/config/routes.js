import React from 'react'
import DefaultLayout from "../components/layout/DefaultLayout";

let ChatClientUI = React.lazy(() => import("../pages/ChatClientUI"))
let Signup = React.lazy(() => import("../pages/Signup"))
let Home = React.lazy(() => import("../pages/Home"))

const MAIN_ROUTES = [
    {path: '/signup', component: Signup},
    {path: '/chat', component: ChatClientUI},
    {path: '/', component: Home}
];

const Layout = (props) => <DefaultLayout {...props} mainRoutes={MAIN_ROUTES}/>;

const APP_ROUTES = [
    {path: '/login', component: Signup},
    {path: '/404', component: null},
    {path: '/', exact: false, component: Layout}
];

export default APP_ROUTES;
