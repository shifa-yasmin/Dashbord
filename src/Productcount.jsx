import { useEffect, useState } from 'react'
import axios from "axios"
const Productcount = () => {
    const [product,setProduct]=useState([]);
    const [users,setUsers]=useState([]);
    const [orders,setOrders]=useState([])
 useEffect(() => {
  axios.get("http://localhost:3000/products")
    .then((res) => setProduct(res.data));

  axios.get("http://localhost:3000/users")
    .then(res=>setUsers(res.data))

  axios.get("http://localhost:3000/orders")
    .then((res) => setOrders(res.data));
}, []);
  return (
    <div className='bg-pink-100 min-h-screen flex items-center  gap-6'>
    <div className='flex flex-row bg-white p-20 rounded-2xl'>
        <h1 className='text-2xl'>Product</h1>
        <h1>{product.length}</h1>
    </div>
    <div className='flex flex-row bg-white p-20 rounded-2xl '>
        <h1 className='text-2xl'>Users</h1>
        <h1>{users.length}</h1>
    </div>
    <div className='flex flex-row bg-white p-20 rounded-2xl '>
        <h1 className='text-2xl'>Users</h1>
        <h1>{orders.length}</h1>
    </div>
    </div>
  )
}

export default Productcount