import React from 'react'
import { Outlet } from "react-router-dom"
import Sidebar from './Sidebar'
import "./Layout.css";
function Layout() {
  return (
    <>
    <Sidebar/>
    <div className="main-content">
        <Outlet />
      </div>
    </>
  )
}

export default Layout