import { StrictMode } from 'react'

// * 1. :npm i react-router-dom

import { createRoot } from 'react-dom/client'

// * 2. import these components to create a router

import {BrowserRouter,createBrowserRouter,createRoutesFromElements,Route,RouterProvider} from 'react-router-dom'
import './index.css'

import TextNumCalc from './Components/TextNumCalc/TextNumCalc.jsx'
import Home from './Components/Home/Home.jsx'
import Tailwindcss from './Components/Tailwindcss/Tailwindcss.jsx'
import Layout from './Layout.jsx'
import PasswordGenerator from './Components/Password-Generator/PasswordGenerator.jsx'
import FirstCounter from './Components/FirstCounter/FirstCounter.jsx'
import RLayout from './Components/React-Router/RLayout.jsx'
import RHome from './Components/React-Router/Components/Home/RHome.jsx'
import About from './Components/React-Router/Components/About/About.jsx'
import LoginPage from './Components/React-Router/Components/Login/Login.jsx'
import User from './Components/React-Router/Components/User/User.jsx'
import Github from './Components/React-Router/Components/GitHub/Github.jsx'

// * 3. create a router object using createBrowserRouter() method

// const router = createBrowserRouter([
//   //TODO: Create a component router with element <Layout/> to use as header and footer (elements for page navigation)
//   {
//     path:'/', // use path / to get back to the base of url
//     element:<Layout/>, 
//     children:[
//       //* Put all the other addresses inside the children of layout
//       {
//         path:'/', //Address that can be used in Link and NavLink
//         element:<Home/> , //Component that gets rendered. here it's a home page
//       },
//       {
//         path:'TextNumCalc',//! use exact name used as here
//         element: <TextNumCalc/>
//       },
//       {
//         path:'Tailwindcss',// nested components
//         element: <Tailwindcss/>
//       },
//       {
//         path:'FirstCounter',
//         element: <FirstCounter/>
//       },
//       {
//         path:'PasswordGenerator',
//         element: <PasswordGenerator/>
//       },
//       {
//         path:'RLayout',
//         element:<RLayout/>,
//         children: [
//                 {
//                   path:"",
//                   index:true,
//                   element: <RHome/>
//                 },
//                 {
//                   path:"about",
//                   element: <About/>
//                 },
//                 {
//                   path:"login",
//                   element: <LoginPage/>
//                 }
//         ]
//       }
//     ]
//   }
// ])

//* Alternate Router definition method

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout/>}> //Children are 
      
        <Route path='/' element={<Home/>}/>                                 
        <Route path='TextNumCalc' element={<TextNumCalc/>}/>                
        <Route path='Tailwindcss' element={<Tailwindcss/>}/>                
        <Route path='FirstCounter' element={<FirstCounter/>}/>              
        <Route path='PasswordGenerator' element={<PasswordGenerator/>}/>    
        <Route path='RLayout' element={<RLayout/>}>                         
            <Route path='' index:true element={<RHome/>}/>                  
            <Route path='about' element={<About/>}/>                        
            <Route path='login' element={<LoginPage/>}/>                    
            <Route path='user/:userid' element={<User/>}/>                    
            <Route path='github' element={<Github/>}/>                    
        </Route>                                                            

    </Route>
  )
)

createRoot(document.getElementById('root')).render(

  //* 4. render the router using RouterProvider
  <StrictMode>
    <RouterProvider router ={router}/>
  </StrictMode>,
)
