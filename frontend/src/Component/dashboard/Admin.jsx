import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Logout from '../auth/Logout';
import { StudentForm } from '../Form';

const Admin = ({ name }) => {
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [parents, setParents] = useState([]);
    const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllUsers = async () => {
      try {
        const res = await axios.get('http://localhost:3000/api/admin/');
        const {user , student, teacher, parent } = res.data.data;
        setStudents(student);
        setTeachers(teacher);
        setParents(parent);
        setUsers(user)
        console.log(res.data.data)
      } catch (err) {
        console.error('Error fetching admin data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllUsers();
  }, []);

  return (
    <div className=''>
      < Logout />
      <h2>Welcome Back, {name}</h2>
      {loading ? (
        <p>Loading data...</p>
      ) : (
        <>
          <section>
            <h3>Users</h3>
            <ul>{users.map(u => <li key={u._id}>{u.name} {u.role} < StudentForm /></li>)}</ul> // ✅
          </section>

          
        </>
      )}
    </div>
  );
};

export default Admin;