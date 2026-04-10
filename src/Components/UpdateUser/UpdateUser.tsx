import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import UserForm from '../userForm/UserForm';

interface UserData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate: string ;
  age: number;
}

export default function UpdateUser() {
  const { id } = useParams();
  const navigate = useNavigate();
 const [user, setUser] = useState<UserData | null>(null);

 const getUser = async () => {
      try {
        let res = await axios.get(`https://dummyjson.com/users/${id}`);
        setUser(res.data);
      } catch (error) {
        toast.error('Error fetching user data!');
      }
    };
    
  useEffect(()=>{
   
    getUser();
  }, [id]);

 
  const onSubmit = async (data:UserData) => {
    try {
      await axios.put(`https://dummyjson.com/users/${id}`, data);
      toast.success('User Updated Successfully✨');
      navigate('/dashboard/users');
      
    } catch (error) {
      toast.error('Ooops Something Error❗');
    }
  };

  if(!user) return <p>Loading...</p>;

  return (
    <UserForm defaultValues={user} onSubmit={onSubmit} />
  );
}
