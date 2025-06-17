import React from 'react'
import { Outlet } from 'react-router'
import Navber from '../components/common/Navber'
import Footer from '../components/common/Footer'

const MainLayout = () => {
  return (
    <div>
      <Navber/>
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default MainLayout