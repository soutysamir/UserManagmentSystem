
import { GoBell } from 'react-icons/go'
import { IoCaretBackCircleOutline } from 'react-icons/io5'
import { AuthContext } from '../../Context/AuthContext'
import { useContext } from 'react'

export default function NavBar() {
   let {userData}:any= useContext(AuthContext)  
  return (
    <>
    <div className=' p-3 d-flex justify-content-between align-items-center  '>
       <div>
        <IoCaretBackCircleOutline size={25} color='var(--mainColor)' />
        <h6 style={{color:'var(--mainColor)'}}>{userData?.email}</h6>
       </div>
        <div className='d-flex align-items-center  mx-3'>
          <input className="form-control me-2 " style={{borderColor:'var(--mainColor)'}} type="search" placeholder="Search...." aria-label="Search"/>
          <GoBell className='ms-2' size={25} color='var(--mainColor)' />
        </div>
    </div>
    </>
  )
}
