import React from 'react'
//* Import Outlet from react-router-dom
import { Outlet } from 'react-router-dom'
import Header from './Components/Header/Header'
function Layout() {
  return (
    <div>
      {/* Render parts which are used for navigation */}
      <Header/>
      {/* Outlet creates empty spaces in the whole page where the components are not rendered like a photo frame */}
      <Outlet/>
    </div>
  )
}

export default Layout
