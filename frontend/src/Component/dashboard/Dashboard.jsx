import React from 'react'
import Admin from './Admin'
import { useLocation } from 'react-router-dom';



const Dashboard = () => {
  const location = useLocation()
  const role = location.state?.role
  const name = location.state?.name
  console.log("Role in Dashboard:", role);
    

  return (
    <div>
      
      <div className='Admin Dashboard'>
        {role==="Admin" ? < Admin name = {name} /> : <div>Dashboard</div> }

      </div>
    </div>
  )
}

export default Dashboard