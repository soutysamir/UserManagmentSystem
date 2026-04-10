import Form from 'react-bootstrap/Form';
import { images } from '../../assets/images.ts'
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useContext, useEffect } from 'react';
import { AuthContext } from '../../Context/AuthContext.tsx';


interface LoginFormInputs{
  username:string;
  password:string;
}
interface AuthContextType{
  saveUserData:()=>void
}

export default function SignIn() {
 const {saveUserData} =useContext(AuthContext) as AuthContextType
const{register,handleSubmit,formState:{errors},reset} =useForm<LoginFormInputs>({mode:'all'})
const navigate= useNavigate();
useEffect(() => {
  reset({ username: '', password: '' });
}, []);
const  onSubmit=async(data:LoginFormInputs)=>{
  try {
    const response =await axios.post('https://dummyjson.com/auth/login',data)
    localStorage.setItem('userToken',response?.data?.accessToken)
    saveUserData()
   
    toast.success('Great! Login completed successfully✨💚')
    navigate('/dashboard')
     reset()
  } catch (error) {
      toast.error('Oops! Something went wrong 😢 Please try again.')
  }
}

  return (
    <>

<section className={`vh-100 container-fluid bg-dark overflow-hidden customBg`}>
  
  <div className="row h-100 align-items-center g-0">

    {/* FORM */}
    <div className="col-12 col-md-8 col-lg-7 d-flex justify-content-center align-items-center">
      
      <div className="bg-white shadow-lg rounded-4 p-4 p-md-4 py-md-5  w-auto" style={{maxWidth: "450px"}}>

        <h2 className="fw-semibold title text-center mb-5">User Management System</h2>

        <div className="text-center my-3">
          <h5 className="text-uppercase mt-4">Sign In</h5>
          <small className="text-muted">
            Enter your credentials to access your account
          </small>
        </div>

        <Form onSubmit={handleSubmit(onSubmit)} > 
          <Form.Group  className="mb-3">
            <Form.Label className=' text-black fw-medium'>User Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter user name"
              {...register('username',{required:'UserName is Required!!!!',validate: value => value.trim().length > 0 || 'Cannot start with space'})}
            />
            {errors.username && <span className='text-danger'>{errors.username.message}</span>}
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label className='text-black fw-medium'>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter password"
              {...register('password',{required:'Password is Required!!!!'})}
            />
             {errors.password && <span className='text-danger '>{errors.password.message}</span>}
          </Form.Group>

          <button className="btn customBtn  w-100 py-2 my-1">
            Sign In
          </button>
        </Form>

      </div>

    </div>

    {/* IMAGE */}
    <div className="d-none d-md-block col-md-4 col-lg-4 h-100">
      <img
        src={images.man6}
        alt="login"
        className={`w-100 h-100 object-fit-cover `}
      />
    </div>

  </div>

</section>









    
    
    </>
  )
}
