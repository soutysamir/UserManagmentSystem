import  { useContext } from 'react'
import { AuthContext } from '../Context/AuthContext'
import { Navigate } from 'react-router-dom'

export default function ProtectedRoutes(props:any) {
    const {User}:any=useContext(AuthContext)
    if(localStorage.getItem('userToken')|| User){
        return props.children
    }
    else{
        return <Navigate to={'/'}/>
    }
}
