import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './NavBar.css';

export default function NavBar() {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div>
      <nav className="navbar">
        <div className="left-side">
          <span className="current-time">{currentTime}</span>
        </div>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">
              Home Page
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/AboutMe" className="nav-link">
              About Me
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/">
              <img
                src="https://cdn.pixabay.com/photo/2023/12/19/18/14/icon-8458165_1280.jpg"
                alt="Site Logo"
                style={{ width: '100px', height: 'auto' }}
              />
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/Cars" className="nav-link">
              Add Cars
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/CarsSearch" className="nav-link">
              Search Car
            </Link>
          </li>
          <li className="ConnectUs-nav-item">
            <Link to="/ConnectUs" className="nav-link">
              Contact Us
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
