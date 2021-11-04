import React from 'react'
import DefaultLayout from "../components/layout/DefaultLayout";

let ChatClientUI = React.lazy(() => import("../pages/ChatClientUI"))
//

const MAIN_ROUTES = [
    {path: '/chat', component: ChatClientUI}
];

const Layout = (props) => <DefaultLayout {...props} mainRoutes={MAIN_ROUTES}/>;

const APP_ROUTES = [
    {path: '/login', component: null},
    {path: '/404', component: null},
    {path: '/', exact: false, component: Layout}
];

export default APP_ROUTES;
