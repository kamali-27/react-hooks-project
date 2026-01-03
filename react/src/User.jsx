import React, { useContext } from 'react';
import { userContext } from '../pages/Home';

const User = ({ name, age }) => {
  const contextValue = useContext(userContext);

  return (
    <div>
      <h2>useContext value: {contextValue}</h2>
      I am {name}
      <h2>age: {age}</h2>
    </div>
  );
};

export default User;
