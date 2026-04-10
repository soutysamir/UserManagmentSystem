
import { useEffect } from 'react';
import { Form } from 'react-bootstrap';
import { useForm } from 'react-hook-form';


interface UserData{
  firstName:string;
  lastName:string;
  email:string;
  phone:string;
  birthDate:string ;
  age:number;
}

interface Props {
  defaultValues?: UserData;
  onSubmit?: (data: UserData) => void;
  readOnly?: boolean;
}
export default function UserForm({ defaultValues, onSubmit,readOnly }: Props) {
const formatDate = (date: string | Date) => {
  if (!date) return '';
  return new Date(date).toISOString().split('T')[0];
};
let {register,handleSubmit,formState:{errors},reset}=useForm<UserData>({
    defaultValues,
     mode: 'all'

  });

useEffect(() => {
  if (defaultValues) {
    reset({
      ...defaultValues,
      birthDate: formatDate(defaultValues.birthDate)
    });
  }
}, [defaultValues]);
  return (
    <>
 {/* //////////Add User Form/////////// */}

   <form onSubmit={onSubmit ? handleSubmit(onSubmit) : undefined} className='m-md-5 m-2 p-md-5 p-3 shadow-lg p-0 rounded-4 max-vh-100'>
      <div className="row py-4  ">
        <div className=" col-6 col-md-6">
            <Form.Group  className="mb-3">
            <Form.Label className=' text-black fw-medium'>First Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your First Name"
              disabled={readOnly}
              {...register('firstName',readOnly ? {}:{required:'firstName is Required!!!!',validate: value => value.trim().length > 0 || 'Cannot start with space',}
               
              )}
            />
            {errors.firstName && <span className='text-danger'>{errors.firstName.message}</span>}
          </Form.Group>

             <Form.Group  className="mb-3">
            <Form.Label className=' text-black fw-medium'>Email</Form.Label>
            <Form.Control
              type="email"
              disabled={readOnly}
              placeholder="Enter your Email"
              {...register('email',readOnly ? {}:{required:'email is Required!!!!',pattern :{value:/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/ ,message:'Sorry Email Is NotVaild!!'}})}
            />
            {errors.email && <span className='text-danger'>{errors.email.message}</span>}
          </Form.Group>
              <Form.Group  className="mb-3">
            <Form.Label className=' text-black fw-medium'>Phone Number</Form.Label>
            <Form.Control
              type="tel"
              disabled={readOnly}
              placeholder="Enter your phone"
              {...register('phone',readOnly ? {}:{required:'phone is Required!!!!'})}
            />
            {errors.phone && <span className='text-danger'>{errors.phone.message}</span>}
          </Form.Group>
        </div>

             <div className=" col-6 col-md-6">
            <Form.Group  className="mb-3">
            <Form.Label className=' text-black fw-medium'>Last Name</Form.Label>
            <Form.Control
              type="text"
              disabled={readOnly}
              placeholder="Enter your LastName"
              {...register('lastName',readOnly ? {}:{required:'lastName is Required!!!!'})}
            />
            {errors.lastName && <span className='text-danger'>{errors.lastName.message}</span>}
          </Form.Group>

             <Form.Group  className="mb-3">
            <Form.Label className=' text-black fw-medium'>Age</Form.Label>
            <Form.Control
              type="number"
              disabled={readOnly}
              placeholder="Enter your Age"
              {...register('age',readOnly ? {}:{required:'age is Required!!!!',max:{value:60 , message:'Max Age is 60'},min:{value:20,message:'Minimum Age is 20'}})}
            />
            {errors.age && <span className='text-danger'>{errors.age.message}</span>}
          </Form.Group>
              <Form.Group  className="mb-3">
            <Form.Label className=' text-black fw-medium'>Birth Date</Form.Label>
            <Form.Control
              type="date"
              disabled={readOnly}
              placeholder="Enter your birthdate"
              {...register('birthDate',readOnly ? {}:{required:'birthDate is Required!!!!'})}
            />
            {errors.birthDate && <span className='text-danger'>{errors.birthDate.message}</span>}
          </Form.Group>
        </div>
        {!readOnly && (
  <div className='text-center p-3'>
    <button type='submit' className="btn customBtn">
      {defaultValues ? "Update User" : "Add User"}
    </button>
  </div>
)}
      </div>
     </form> 
    

    
    </>
  )
}
