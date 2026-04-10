import { CgProfile } from "react-icons/cg";
import { FaRegUser } from "react-icons/fa";
import { HiOutlineUsers } from "react-icons/hi";
import { IoHomeOutline } from "react-icons/io5";
import { LuLogOut } from "react-icons/lu";
import { Menu, MenuItem, Sidebar } from "react-pro-sidebar";
import {  NavLink } from "react-router-dom";
import { TbLogout, TbLogout2 } from "react-icons/tb";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext.tsx";

interface SideBarProps {
  collapse: boolean;
  setcollaps: (value: boolean) => void;
}

export default function SideBar({collapse,setcollaps}:SideBarProps) {
 const {userData,deleteUserData}:any= useContext(AuthContext)  
 
  const toggleCollapse=()=>{
    setcollaps(!collapse)
  }
  return (
    <>
<div className="sideBarContainer position-fixed  vh-100 ">
      <Sidebar collapsed={collapse} className="vh-100 sidebar " >
        
        <div className="d-flex justify-content-between align-items-center m-2">     
          <h3
  className="text-uppercase title m-0">{collapse ? "U" : "UMS"}</h3>
          {
            collapse ? < TbLogout onClick={toggleCollapse} size={25}  className="mx-2" />:
            < TbLogout2 onClick={toggleCollapse}  size={25} className="mx-2 " />
          }
        </div>
<div className="text-center mb-4">
  <img className="customImage " 
   style={{
      width: collapse ? "70px" :"",
      height: collapse ? "70px":"", 
    }}
   src={userData?.image} alt="ProfileImage" />
  <h5>{userData?.firstName}</h5>
  <h6 className="textColor text-capitalize" >admin</h6>
</div>

  <Menu className="mx-4"
 menuItemStyles={{
  button: {
    "&.active": {
      backgroundColor: "var(--HoverColor)",
      color: "#fff",
      fontWeight: "700",
    },
  },
}}
  >
    <MenuItem className="mb-2"  icon={<IoHomeOutline />} component={<NavLink to="/dashboard" end/>}> Home</MenuItem>
    <MenuItem className="mb-2" icon={<HiOutlineUsers />} component={<NavLink to="/dashboard/users" />}> Users</MenuItem>
    <MenuItem className="mb-2" icon={<FaRegUser />} component={<NavLink to="/dashboard/adduser" />}> Add User</MenuItem>
    <MenuItem className="mb-2" icon={<CgProfile />} component={<NavLink to="/dashboard/profile" />}> Profile</MenuItem>
    <MenuItem className="mb-2" icon={<LuLogOut />} onClick={deleteUserData} component={<NavLink to="/signin" />}> Logout</MenuItem>
  </Menu>
</Sidebar>
</div>
    </>
  )
}
