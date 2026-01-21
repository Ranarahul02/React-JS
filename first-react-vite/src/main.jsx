import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react'

import App from './App.jsx'

/* 1.-> It Can allowed that code of app.jsx can be written in main

function MyApp(){
    return (
        <h1>My App!</h1>
    )
}

*/

/* 2.-> React work similarly but here name is mention is doesn't match with react so that it not run

const reactElement = {
    type: 'a',
    props: {
        href: "https://google.com",
        target: '_blank'
    },
    children: "Click me to visit Google site"
};

*/

/* 3.--> this is react
const reactElement = (
    <h1>this is react element</h1>
)
*/

/* --> This way react run element
const reactElement = React.createElement(
    'a',
    {href: "https://google.com",target: '_blank'},
    'Visit Google'
)

*/
createRoot(document.getElementById('root')).render(

    // <MyApp /> -> It is used for calling MyApp
    // MyApp() --> It can also used for calling MyApp
    // reactElement --> It is used for calling reactElement which uses Create element from React
)
