import axios from 'axios';
import React, { useState } from 'react';

export const StudentForm = () => {
  const [showForm, setShowForm] = useState(false);

  const handleToggle = () => {
    setShowForm(prev => !prev);
  };
  const [formData , setFormData] = useState({
    rollNumber : "",
    grade : "",
    className : "",
    section : "",
    parentName: "",
    parentEmail : ""
  })
  const handleChange = (e) => {
    const {name , value} = e.target 
    setFormData((prev)=>({
      ...prev ,
      [name]: value

    }))


  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
    const res = await axios.post('http:localhost:3000/api/admin/',formData ,{
      withCredentials : true ,
    })
    setMessage(res.data.message || "login Successfull")
  }
  catch(error){
    setMessage(error.response?.data?.message )

  }
}
  

  return (
    <div className="p-4">
      <button
        onClick={handleToggle}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {showForm ? 'Hide Form' : 'Add Student'}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-4 space-y-2">
          <input
            type="text"
            name="rollNumber"
            placeholder="Roll Number"
            className="block w-full border rounded px-2 py-1"
            onChange={handleChange}
            value={formData.rollNumber}
          />
          <input
            type="text"
            name="grade"
            placeholder="Grade"
            className="block w-full border rounded px-2 py-1"
            onChange={handleChange}
            value={formData.grade}
          />
          <input 
          type='text'
          name='className'
          placeholder='Enter Class'
          onChange={handleChange}
          value={formData.className}
          className='block w-full border rounded px-2 py-1'
          />
          <input type="text"
          name='section'
          placeholder='Enter Section'
          onChange={handleChange}
          value={formData.section}
          className='block w-full border rounded px-2 py'
          />
          <input type="text"
          name='parentName'
          placeholder='Enter Parent Name' 
          onChange={handleChange}
          value={formData.parentName}
          className='block w-full border rounded px-2 py'
          />
          <input type="text"
          name='parentEmail'
          placeholder='Enter Parent Email'
          onChange={handleChange}
          value={formData.parentEmail}
          className='block w-full border rounded px-2 py'
           />
          
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Submit
          </button>
        </form>
      )}
    </div>
  );
};

export const TeacherForm = () => {
    return (
        <div>
          <button>

          </button>

        </div>
    )
}

export const ParentForm = () => {
  return(
    <div>

    </div>
  )
}

export const ClassForm = () => {
  return(
    <div>

    </div>
  )
}
export const SubjectForm = () => {
  return(
    <div>

    </div>
  )
}