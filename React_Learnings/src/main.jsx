import { StrictMode } from 'react'

// * 1. :npm i react-router-dom

import { createRoot } from 'react-dom/client'

// * 2. import these components to create a router

import {BrowserRouter,createBrowserRouter,RouterProvider} from 'react-router-dom'
import './index.css'

import TextNumCalc from './Components/TextNumCalc/TextNumCalc.jsx'
import Home from './Components/Home/Home.jsx'
import Tailwindcss from './Components/Tailwindcss/Tailwindcss.jsx'
import Layout from './Layout.jsx'
import LearningHooks from './Components/FirstCounter/FirstCounter.jsx'
import PasswordGenerator from './Components/Password-Generator/PasswordGenerator.jsx'
import FirstCounter from './Components/FirstCounter/FirstCounter.jsx'

// * 3. create a router object using createBrowserRouter() method

const router = createBrowserRouter([
  //TODO: Create a component router with element <Layout/> to use as header and footer (elements for page navigation)
  {
    path:'/', // use path / to get back to the base of url
    element:<Layout/>, 
    children:[
      //* Put all the other addresses inside the children of layout
      {
        path:'/', //Address that can be used in Link and NavLink
        element:<Home/> , //Component that gets rendered. here it's a home page
      },
      {
        path:'TextNumCalc',//! use exact name used as here
        element: <TextNumCalc/>
      },
      {
        path:'Tailwindcss',// nested components
        element: <Tailwindcss/>
      },
      {
        path:'FirstCounter',
        element: <FirstCounter/>
      },
      {
        path:'PasswordGenerator',
        element: <PasswordGenerator/>
      },
    ]
  }
])

createRoot(document.getElementById('root')).render(

  //* 4. render the router using RouterProvider
  <StrictMode>
    <RouterProvider router ={router}/>
  </StrictMode>,
)
