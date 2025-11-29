/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';

const Header = () => {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header>
      <h1>ToDo List</h1>
      <p>{currentDateTime.toLocaleString()}</p>
    </header>
  );
};

export default Header;
