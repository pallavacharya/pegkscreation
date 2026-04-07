import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Box, Compass, Heart, User, LogIn } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  // Hide navbar on auth and visualizer page for full-screen effect
  if (location.pathname === '/auth' || location.pathname === '/visualizer') return null;

  return (
    <nav className="glass-nav navbar">
      <div className="container nav-content">
        <Link to="/" className="brand">
          <Box className="brand-icon" />
          <span className="brand-text">LuxeVista 3D</span>
        </Link>
        
        <div className="nav-links">
          <Link to="/explore" className={`nav-link ${location.pathname === '/explore' ? 'active' : ''}`}>
            <Compass size={18} /> Explore
          </Link>
          <Link to="/saved" className={`nav-link ${location.pathname === '/saved' ? 'active' : ''}`}>
            <Heart size={18} /> Saved
          </Link>
          <Link to="/profile" className={`nav-link ${location.pathname === '/profile' ? 'active' : ''}`}>
            <User size={18} /> Profile
          </Link>
        </div>

        <div className="nav-actions">
          <Link to="/auth" className="btn btn-primary">
            <LogIn size={18} /> Sign In
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
