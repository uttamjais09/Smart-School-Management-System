import React, { useState, useEffect } from 'react'
import logo from '../assets/image4.png'
import { Link } from 'react-router-dom'

const Navbar2 = () => {
    const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // Change threshold as needed
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    
           <div
      className={`fixed absolute   top-9 left-4  py-2 rounded-md w-full z-40 transition-colors duration-300 ${
        scrolled ? 'bg-white' : 'bg-transparent bg-opacity-70'
      }`}
    >

    <div className="flex items-center justify-between px-4 py-2">
  {/* Logo & Title */}
  <div className="flex items-center gap-4">
    <img src={logo} alt="School Logo" className="w-16 h-16 object-contain" />
    <div>
      <h1 className="text-xl text-red-500 font-bold ">Cotati-Rohnert Park</h1>
      <p className="text-xl text-red-400 font-semibold">Unified School District</p>
    </div>
  </div>

  {/* Dropdowns & Actions */}
  <div className="flex flex-wrap gap-2 text-yellow-600 font-semibold text-[18px]">
    {/* Select menus and buttons here */}
  </div>
</div>
<div>
    <div className=' text-[20px]  flex gap-4 absolute right-9  text-yellow-300 font-bold  top-5'>
        <select className='px-2 py-1 rounded cursor-pointer'>
            <option disabled selected>Choose School</option>
          <option >Elementary</option>
          <option>Middle</option>
          <option>High School</option>

        </select>
        <select className='px-2 py-1 rounded cursor-pointer' >
          <option disabled selected>District</option>
          <option>Varanasi</option>
          <option>Delhi</option>
          <option>Allahabad</option>
          
        </select>
        <select className='px-2 py-1 rounded cursor-pointer'>
          <option disabled selected>Departments</option>
          <option >District</option>
          <option>District</option>
          <option>District</option>
        </select>
        <select className=' px-2 py-1 rounded cursor-pointer'>
          <option disabled selected>Family Resourses</option>
          <option>District</option>
          <option>District</option>
          <option>District</option>
        </select>
        <select className='px-2 py-1 rounded cursor-pointer' >
          <option disabled selected>Programs</option>
          <option>District</option>
          <option>District</option>
          <option>District</option>
        </select>
        <button className='border border-yellow-400 rounded p-2 cursor-pointer' >Find your School </button>
      <Link to = '/login'><button className='text-black bg-yellow-400 cursor-pointer p-2'>Enroll Now</button></Link>
    </div>
    <div>
      
    </div>
</div>

    </div>

    
  )
}

export default Navbar2