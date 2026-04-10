import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import axios from "axios";
import UserForm from "../userForm/UserForm";

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  age: number;
  birthDate: string;
  image: string;
}
export default function Profile() {

   let {userData}:any= useContext(AuthContext)  
    const [user, setUser] = useState<User | null>(null);

const getCurrentUser = async () => {
    try {
      if (userData?.id) {
        let response = await axios.get(
          `https://dummyjson.com/users/${userData.id}`
        );
        setUser(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

 useEffect(() => {
    getCurrentUser();
  }, [userData]);
  
  return (
    <>
                   {/* //////////Header/////////// */}
    
      <div className="d-flex  justify-content-between mx-3 mx-md-5">
        <h3 className="text-capitalize">profile</h3>
      </div>
      <hr className="mx-3  mx-md-5 text-muted" /> 
      <div className=" profileform mx-3 mx-md-5  shadow-lg p-2 p-md-5  rounded-4">
        <div className=" profileImageContain  mb-4 ">
          <img
            src={user?.image}
            alt="Profile"
            className="profileImage "
          />
        </div>

      <UserForm
  defaultValues={user || undefined}
  readOnly={true}
/>
      </div>

    </>
  )
}
