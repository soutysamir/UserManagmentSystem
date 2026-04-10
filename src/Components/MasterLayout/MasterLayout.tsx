import SideBar from '../SideBar/SideBar'
import NavBar from '../NavBar/NavBar'
import { Outlet } from 'react-router-dom'
import { useState } from 'react'

export default function MasterLayout() {
let [collapse,setcollaps]=useState(false)

  return (
    <>
    <div className={`layout ${collapse ? "collapsed" : ""}`}>
      <SideBar collapse={collapse} setcollaps={setcollaps}/>
        <div className="w-100 mainContent"> 
          <NavBar/>
        
        <div className='pageContent' style={{ height: "100vh", overflowY: "auto" }}>
        
         <Outlet/>
        </div>
      </div>
   </div>
    </>
  )
}
