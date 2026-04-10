
import axios from 'axios';
import { useEffect, useState } from 'react';
import Table from 'react-bootstrap/Table';
import { FaRegEdit } from 'react-icons/fa';
import { RiDeleteBin6Line } from 'react-icons/ri';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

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


export default function Users() {
  let Navigate= useNavigate()
let [users,setusers]=useState<User[]>([])

const [show, setShow] = useState(false);
const [userId, setUserId] = useState<null |number>(null);
const [userData, setUserData] = useState<null |User>(null);
  const handleClose = () => setShow(false);
  const handleShow = (user:User) =>{
    setShow(true);
    setUserId(user.id)
  setUserData(user)
  } 
  let handleDelete=async()=>{
     try {
      await axios.delete(`https://dummyjson.com/users/${userId}`)
      handleClose();
      toast.success("User Deleted Sucessfully✨✅")
      getusers();
     } catch (error) {
      toast.error('Ooops Somtheing Error❗❗❗')
     }
  }

  let getusers= async()=>{
    try {
      let response=await axios.get('https://dummyjson.com/users')
      setusers(response.data.users || null)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(()=>{
  getusers()
  },[])
   
 let moveToAddUser =()=>{
 Navigate('/dashboard/adduser')
 }

  return (
    <>
                   {/* //////////Header/////////// */}
    <div className="d-flex justify-content-between mx-5  ">
      <h3 className="text-capitalize">users List</h3>
      <button onClick={moveToAddUser} className="text-capitalize btn customBtn"> Add new user</button>
    </div>
    <hr className="mx-5 text-muted" />
                     {/* //////////Table/////////// */}
 <div className='mx-md-5 mx-2  d-none d-md-table text-center '>
  <Table striped borderless  >
      <thead>
        <tr>
          <th></th>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Gender</th>
          <th>Age</th>
          <th>BirthDate</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
       {users.map((user)=>(
         <tr className='' key={user?.id}>
          <td><img src={user?.image} className='w-25' alt="userImage" /></td>
          <td>{user?.firstName} {user?.lastName}</td>
          <td>{user?.email}</td>
          <td>{user?.phone}</td>
          <td>{user?.gender}</td>
          <td>{user?.age}</td>
          <td>{user?.birthDate}</td>
          <td><FaRegEdit onClick={() => Navigate(`/dashboard/updateuser/${user?.id}`)} style={{color:'var(--BgBtn) ', cursor: "pointer"}}  size={20} /> <RiDeleteBin6Line size={20} onClick={()=>handleShow(user)} style={{ cursor: "pointer"}} className='text-danger  mx-2'/> </td>
        </tr>
       ))}
      
      </tbody> 
    </Table>
                     {/* //////////Modal/////////// */}
     <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Are you sure you want to delete <span>{userData?.firstName} {userData?.lastName}</span>!!!!</Modal.Title>
        </Modal.Header>
        <Modal.Body>This action will permanently delete this item and all associated data!</Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
          <Button variant="primary" onClick={handleClose}>
            Cancle
          </Button>
        </Modal.Footer>
      </Modal>
 </div>
                         {/* //////////cards/////////// */}

 <div className='d-block d-md-none mx-2'>
  {users.map(user => (
    <div key={user.id} className='shadow-lg rounded-4 p-3 mb-3 border'>
      <div className='d-flex align-items-center mb-2'>
        <img src={user.image} className='rounded-circle me-3' width={50} height={50} alt="user"/>
        <h5 className='m-0'>{user.firstName} {user.lastName}</h5>
      </div>
      <p className='mb-1'><strong>Email:</strong> {user.email}</p>
      <p className='mb-1'><strong>Phone:</strong> {user.phone}</p>
      <p className='mb-1'><strong>Gender:</strong> {user.gender}</p>
      <p className='mb-1'><strong>Age:</strong> {user.age}</p>
      <p className='mb-2'><strong>BirthDate:</strong> {user.birthDate}</p>
      <div className='d-flex justify-content-end'>
        <FaRegEdit onClick={() => Navigate(`/dashboard/updateuser/${user.id}`)} style={{color:'var(--BgBtn)', cursor: "pointer"}} size={20} /> 
        <RiDeleteBin6Line size={20} onClick={()=>handleShow(user)} style={{ cursor: "pointer"}} className='text-danger mx-2'/>
      </div>
    </div>
  ))}
</div>
    </>
  )
}
