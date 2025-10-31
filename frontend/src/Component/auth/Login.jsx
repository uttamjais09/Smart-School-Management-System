import React, { useState } from 'react'
import axios from 'axios'
import {useNavigate , Link} from 'react-router-dom'
import Loginphoto from '../../assets/login.avif'


const Login = () => {
  const navigate = useNavigate()
  const [formData , setFormData] = useState({
    email: "" ,
    password: ""
  })
  const [loading, setLoading] = useState(false);


  const [message , setMessage ]= useState("")
  const handleChange = (e)=>{
    const {name , value }=e.target
    setFormData((prev)=>({
      ...prev,
      [name]:value
    }))
  }
  const handleSubmit= async (e) => {
    e.preventDefault()
    try {
       setLoading(true)
      const res = await axios.post("http://localhost:3000/api/user/login",formData ,{
        withCredentials : true 
      })
    //  console.log(res.data);
      
     // const userRole = res.data.user.role
     const {role , name} = res.data.user
     navigate('/dashboard',{state : {role , name}})
      setMessage(res.data.message || "login Successfull")
    //  navigate('/dashboard',{state : {role : userRole}})
      
    } catch (error) {
      setMessage(error.response?.data?.message )
      
    }finally{
      setLoading(false)
    }


  }
  return (
    <div className='relative items-center justify-center'>
      <img src={Loginphoto} alt="image" className='w-full'/>
      <div className='w-1/2 absolute top-50 ml-100 rounded-xl   bg-white p-8'>
        <div className='text-5xl text-center text-yellow-500 font-bold'>Welcome Back , Login Please </div>
        <div className='text-4xl p-10 text-center  '>
          {message && <p className='text-center text-sm text-purple-600 mb-4'>{message}</p>}
          <form onSubmit={handleSubmit}>
          <input type="text"
          placeholder='User Email'
          name='email'
          value={formData.email}
          onChange={handleChange}
          required
          className='w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 '

           />
        
        
        <input type="password"
        placeholder='User Password'
        name='password'
        value={formData.password}
        onChange={handleChange}
        required
        className='w-full px-4 py-3 my-5 bg-gray-100 border border-gray-300 rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 p-5'
           />
           <button
  type='submit'
  disabled={loading}
  className={`my-1 mt-4 px-4 py-2 ml-60 bg-purple-600 text-white rounded-lg flex items-center justify-center transition-all duration-300 ${
    loading ? 'opacity-70 cursor-not-allowed' : ''
  }`}
>
  {loading ? (
    <span className='animate-spin h-10 w-10 border-2 border-t-transparent border-white rounded-full'></span>
  ) : (
    'Submit'
  )}
</button>
           </form>
          
        </div>
         <h1 className='text-xl ml-1 text-center'>If don't have a Account <Link className='text-blue-400' to ='/signUp' >please signUP </Link> </h1>


      </div>
      
    </div>
  )
}

export default Login