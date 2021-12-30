import React from 'react'
import DefaultLayout from "../components/layout/DefaultLayout";

const ChatClientUI = React.lazy(() => import("../pages/Chat"))
const Signup = React.lazy(() => import("../pages/Signup"))
const Home = React.lazy(() => import("../pages/Home"))
const Logout = () => {
    window.parent.postMessage({eventType: 'chatWidget_closeWindow'}, '*')
    return null
}

const MAIN_ROUTES = [
    {path: '/signup',exact: true, component: Signup},
    {path: '/chat',exact: true, component: ChatClientUI},
    {path: '/',exact: true, component: Home}
];

const Layout = (props) => <DefaultLayout {...props} mainRoutes={MAIN_ROUTES}/>;

const APP_ROUTES = [
    {path: '/login', component: Signup},
    {path: '/logout', component: Logout},
    {path: '/404', component: null},
    {path: '/', exact: false, component: Layout}
];

export default APP_ROUTES;
