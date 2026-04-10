import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import UserForm from '../userForm/UserForm';

interface UserData{
  firstName:string;
  lastName:string;
  email:string;
  phone:string;
  birthDate:string;
   age:number;
}
export default function AddUser() {

let navigate= useNavigate()
let onSubmit=async(data:UserData)=>{
  try {
  let response= await axios.post('https://dummyjson.com/users/add',data)
     console.log(response)
      toast.success("User Added Sucessfully✨✅")
     navigate('/dashboard/users')
     } catch (error) {
      toast.error('Ooops Somtheing Error❗❗❗')
     }
  }



  return (
    <>
    {/* //////////Header/////////// */}
    <div className="d-flex justify-content-between mx-5   ">
      <h3 className="text-capitalize">add user</h3>
    </div>
     {/* //////////Add User Form/////////// */}
    <hr className="mx-5 text-muted" />
     <UserForm onSubmit={onSubmit}/>

    </>
   )
}