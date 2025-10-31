import axios from 'axios';
import React from 'react';
import { useNavigate } from 'react-router-dom';


const Logout = () => {
    const navigate = useNavigate()
  const logoutUser = async (e) => {
    e.preventDefault(); // prevent default form submission
    try {
      const res = await axios.get('http://localhost:3000/api/user/logout', {
        withCredentials: true,
      });
      navigate('/')
      console.log('Logged out:', res.data);
      // Optional: redirect or clear storage
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <div>
      <form onSubmit={logoutUser}>
        <button type="submit" className="cursor-pointer">Logout</button>
      </form>
    </div>
  );
};

export default Logout;