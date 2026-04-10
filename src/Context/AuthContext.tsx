import { jwtDecode } from 'jwt-decode';
import  { createContext, useEffect, useState, type ReactNode } from 'react'


interface User{
    id:number;
  image:string;
  firstName:string;
  lastName:string;
  email:string;
  phone:string;
  birthDate:string;
   gender:string;
   age:number;

}

interface AuthContextType{
    userData:User | null;
    saveUserData:()=>void;
     deleteUserData:()=>void
}


export const AuthContext=createContext<AuthContextType|null>(null)
interface AuthContextProvider{
    children:ReactNode;
}

export default function AuthContextProvider({children}:AuthContextProvider){
const [userData,setUserData]=useState<User|null>(null)
 
const saveUserData=()=>{
    const encodedToken=localStorage.getItem('userToken');
if(encodedToken){
    const decodedToken=jwtDecode<User>(encodedToken)
    setUserData(decodedToken)
}
}

  const deleteUserData = () => {
    localStorage.removeItem('userToken');
     setUserData(null);
   
  };
useEffect(()=>{
   if(localStorage.getItem('userToken')){
    saveUserData()
   }

},[])

return(
    <AuthContext.Provider value={{userData,saveUserData,deleteUserData}}> {children}</AuthContext.Provider>
)

}


