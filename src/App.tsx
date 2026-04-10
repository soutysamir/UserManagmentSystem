
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import AuthLayout from './Components/AuthLayout/AuthLayout'
import NoutFound from './Components/NoutFound/NoutFound'
import SignIn from './Components/SignIn/SignIn'
import MasterLayout from './Components/MasterLayout/MasterLayout'
import Home from './Components/Home/Home'
import Users from './Components/Users/Users'
import Profile from './Components/Profile/Profile'
import AddUser from './Components/AddUser/AddUser'
import { ToastContainer } from 'react-toastify'
import UpdateUser from './Components/UpdateUser/UpdateUser'


function App() {

  const routes= createBrowserRouter([
    {
      path:'/',element:<AuthLayout/>,
      errorElement:<NoutFound/>,
      children:[
        {index:true,element:<SignIn/>},
        {path:'signin',element:<SignIn/>}
      ]
  },
  {
  path:'dashboard',element:<MasterLayout/>,
  errorElement:<NoutFound/>,
  children:[
    {index:true,element:<Home/>},
    {path:'home',element:<Home/>},
    {path:'users',element:<Users/>},
    {path:'profile',element:<Profile/>},
    {path:'adduser',element:<AddUser/>},
    {path:'updateuser/:id',element:<UpdateUser/>},
  
  ]
  }
])

  return (
    <>
    <ToastContainer  />
    <RouterProvider router={routes}></RouterProvider>

    </>
  )
}

export default App
