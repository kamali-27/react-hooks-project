// pages/Home.jsx
import React, { createContext } from 'react';
import State from '../hooks/State';
import Form from '../hooks/Form';
export const userContext=createContext()
const Home = () => {
  return (
    <div>
      <userContext.Provider value="asdfg">
        
      </userContext.Provider>
      <Form />
      <State />
    </div>
  );
};

export default Home;
