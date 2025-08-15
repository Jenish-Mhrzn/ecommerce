import React from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
import "./Welcome.css"

const Welcome = () => {
  const location = useLocation();
  const username = location.state?.username || 'Guest'; // fallback if none passed

  return (
    <div className="welcome">
      <h1>Welcome, {username}</h1>
          <Link to="/"><button className='welcome-btn'>Shop Now</button></Link>
    </div>
  );
};

export default Welcome;
