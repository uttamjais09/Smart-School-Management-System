import React from 'react'
import student from '../assets/1.jpg'
import Navbar from './Navbar'
import Navbar2 from './Navbar2'
import Page2 from './Page2'
import Page3 from './Page3'
import Page4 from './Page4'


const Home = () => {
  return (
    <div className='relative'>
      
      <img src={student} className='w-full h-320' alt="student picture" />
      <Navbar />
      <Navbar2 />
      <div className=' absolute top-[300px] font-bold text-center text-white '>
        <h1 className='  text-8xl animate-fade-in mx-30  text-yellow-400'>@ inspire @ connect @ ignite</h1>
        <div className='mt-40 text-4xl text-red-500'>
        <p className='text-blue-800'>A welcoming community that inspires possibilities,connects people and ignities</p>
        <p className='text-center text-blue-800'>Learning !</p>
      </div>
      </div>
      <Page2/>
      <Page3/>
      <Page4 />
   
      </div>
    
  )
}

export default Home