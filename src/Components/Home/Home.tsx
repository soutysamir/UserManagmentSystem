import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
 
  Legend,
  ResponsiveContainer
} from "recharts";
import { toast } from "react-toastify";


interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  age: number;
  birthDate: string;
  gender: string;
  image: string;
}

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);

  // get users
  const getUsers = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/users");
      setUsers(res.data.users);
    } catch (err) {
      console.log(err);
      toast.error('Oops! Something went wrong 😢')
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  // Data for Age Bar Chart
  const ageData = [
    { name: "20-29", count: users.filter(u => u.age >= 20 && u.age <= 29).length,fill:"rgb(138, 227, 243)" },
    { name: "30-39", count: users.filter(u => u.age >= 30 && u.age <= 39).length ,fill:"rgb(138, 227, 243)" },
    { name: "40-49", count: users.filter(u => u.age >= 40 && u.age <= 49).length ,fill:"rgb(138, 227, 243)" },
  ];

  // Data for Gender Pie Chart
  const genderData = [
   { name: "Male", value: users.filter(u => u.gender === "male").length, fill:"rgba(0, 166, 192, 1)" },
      { name: "Female", value: users.filter(u => u.gender === "female").length, fill: "rgb(232, 243, 21)" }
  ];

  return (
    <>
  <div className="container my-5">

  <h2 className="mb-4 fw-bold">Dashboard</h2>

  {/* Cards */}
  <div className="row g-4 mb-5">
    <div className="col-md-4 mx-3 p-3 w-auto  shadow-lg rounded-2">
      <h3 className="fs-3">Total Users: {users.length} </h3>
   
    </div>
 
  
  </div>

  {/* Charts */}
  <div className="row g-4">
    <div className="col-lg-6">
      <div className="bg-white p-4 rounded-3 shadow">
        <h6>Age Distribution</h6>
        
        <ResponsiveContainer width="100%" height={300}>
  <BarChart data={ageData} >
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
    <Bar dataKey="count" radius={[10, 10, 0, 0]} />
  </BarChart>
</ResponsiveContainer>
      </div>
    </div>

    <div className="col-lg-6">
      <div className="bg-white p-4 rounded-3 shadow">
        <h6>Gender Distribution</h6>
        
        <ResponsiveContainer width="100%" height={300}>
  <PieChart>
    <Pie
      data={genderData}
      dataKey="value"
      nameKey="name"
      cx="50%"
      cy="50%"
      outerRadius={90}
      label
    />
    <Tooltip />
    <Legend />
  </PieChart>
</ResponsiveContainer>
      </div>
    </div>
  </div>

</div>
    </>
  );
}