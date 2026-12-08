import React from 'react' //to use React.createElement
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import Name from './How-to-add-new.jsx'

// * you can push functions directly from here instead of creating new jsx file

function MyApp(){  //! must name the function with first letter capital
    return(
    <div>
        <h1>Hello world myApp is running</h1>
        <p>This is myApp()</p>
    </div>
    )
};

// * syntax for creating element in react:

const count = 1000
const anotherElement = React.createElement(
    // 'element type',
        'a',
    // {attribute1,attribute2,...},
        { href: 'https://instagram.com', target: '_blank' },
    // 'innerHTML'-----(child)
        'This is createElement working (Click me to visit instagram)',
    // variable ----(evaluated variable)
    count
)

createRoot(document.getElementById('root')).render(
    <>
        <App />
        <MyApp />
        <Name/>
        {anotherElement}
    </>
)




