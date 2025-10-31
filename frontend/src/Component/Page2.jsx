import React from 'react'
import Image from '../assets/image.png'
import { SlCalender } from "react-icons/sl"
import { RiSchoolLine } from "react-icons/ri";
import { TfiAnnouncement } from "react-icons/tfi";
import { GrResources } from "react-icons/gr";
import { FaBookReader } from "react-icons/fa"
import { FaClipboard } from "react-icons/fa";

const Page2 = () => {
  return (
    <div className='absolute top-[800px]'>
        <div className=' flex mx-40 text-9xl cursor-pointer '>
          
            <button className='w-55 p-10 h-50 bg-green-300' ><FaBookReader /></button>
            <button className='w-55 p-10 h-50 bg-yellow-100'><SlCalender /></button>
            <button className='w-55 p-10 h-50 bg-sky-200'><RiSchoolLine /></button>
            <button className='w-55 p-10 h-50 bg-violet-200'><GrResources /></button>
            <button className='w-55 p-10 h-50 bg-pink-200' ><FaClipboard /></button>
            <button className='w-55 p-10 h-50 bg-blue-200'><TfiAnnouncement /></button>
        </div>
        <div className='bg-white text-teal-600 text-3xl font-bold p-5 mx-40 h-70'>
          <p>  Acheveing excellence by <br /></p>
          <p>  nurturing a love of learning!</p>
          <p className='text-xl text-gray-700 mt-5 text-justify'>A district where all students are welcomed, valued, engaged and excited about learning.<br />
        Students graduate with excellence in critical thinking, a love of learning and are prepared <br /> to move successfully in the world and life.
        Every staff member, working as a team, helps to <br /> create a community of continuous learning, equity and opportunity for all.
</p>
            <img src={Image} alt="image" className=' absolute top-60 right-50'/>
        </div>
    </div>
  )
}

export default Page2