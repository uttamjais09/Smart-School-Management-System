import React, { useState } from 'react'
import oip from '../../assets/sign.jpg'
import {useNavigate , Link} from 'react-router-dom'
import axios from 'axios'

const SignUp = () => {
  const [formData , setFormData] = useState({
    name : '',
    email: '',
    role: '',
    password: ''
  })
  const navigate = useNavigate(); 
  const [loading , setLoading] = useState(false)
  const [message , setMessage] = useState('')

  const handleChange = (e) => {
    const {name , value}= e.target
    setFormData((prev)=>({
      ...prev ,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const res = await axios.post("http://localhost:3000/api/user/",formData,{
        withCredentials : true
      })
      setMessage(res.data.message || "SigUp Successfull")
      navigate('/login')

      
    } catch (error) {
      setMessage(error.response?.data?.message)
      
    }
    finally{
      setLoading(false)
    }

  }
  return (
    <div className='relative'>
      <img src={oip} alt="image" className='w-full h-220' />
      <div className='w-1/2 absolute top-50 ml-100 rounded-xl bg-white p-8'>
      <h1 className='text-5xl text-center text-blue-500 p-5 font-bold'>Welcome , Please SignUp !</h1>
      {message && <p className='text-center text-sm text-purple-600 mb-4'>{message}</p>}
      <form onSubmit={handleSubmit} >
      <input type="text"
      name='name'
      placeholder='Enter Name'
      value={formData.name}
      onChange={handleChange}
      required
      className='w-full text-2xl m-5 font-bold px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500' />
      <input type="text"
      name='email'
      placeholder='Enter Email' 
      onChange={handleChange}
      required
      className='w-full text-2xl m-5 font-bold px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500'/>
     <div className="flex gap-6 my-4">
  {['Admin', 'Teacher', 'Student', 'Parent'].map((role) => (
    <label key={role} className="flex items-center text-xl font-semibold gap-2">
      <input
        type="radio"
        name="role"
        value={role}
        checked={formData.role === role}
        onChange={handleChange}
        className="accent-purple-600"
      />
      {role}
    </label>
  ))}
</div>

      <input type="password"
      name='password'
      placeholder='Enter Password'
      value={formData.password}
      onChange={handleChange} 
      required
      className='w-full text-2xl m-1 font-bold px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500'/>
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
    </div>
  )
}

export default SignUp