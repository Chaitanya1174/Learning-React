import React from 'react'
import Footer from './components/footer/Footer'
import Headers from './components/header/Headers'
import { Outlet } from 'react-router-dom'
import About from './components/About/About'

function Layout() {
  return (
    <>
    <Headers/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default Layout
