// pages/Contact.jsx
import React from 'react';
import {useEffect,useState} from 'react'
const Contact = () => {
  const [users,setUsers]=useState([])
  useEffect(()=>{
    const fetchUsers=async()=>{
      const res=await fetch('https://jsonplaceholder.typicode.com/users')
      const data=await res.json()
     // console.log(date)
      setUsers(data)
    }
    fetchUsers()
  },[])
  return (
    <div>
      <h1>Contact Us</h1>
      <p>Data from APIs</p>
      <ol>
        {users.map((user)=>(
          <li>{user.name}</li>
        ))}
      </ol>
    </div>
  );
};

export default Contact;
