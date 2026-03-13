import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';
import Button from './Button';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Artist<span className="text-accent">Market</span>
        </Link>
        
        <nav className="navbar-links">
          <Link to="/gallery" className="nav-link">Gallery</Link>
          
          {user ? (
            <div className="navbar-user-menu">
              {user.role === 'artist' && (
                <Link to="/artist/dashboard" className="nav-link">Artist Dashboard</Link>
              )}
              {user.role === 'customer' && (
                <Link to="/commissions/my" className="nav-link">My Requests</Link>
              )}
              {user.role === 'admin' && (
                <Link to="/admin/dashboard" className="nav-link text-accent">Admin</Link>
              )}
              <span className="navbar-user-name">Hi, {user.name}</span>
              <Button variant="outline" onClick={handleLogout} className="btn-sm">
                Logout
              </Button>
            </div>
          ) : (
            <div className="navbar-auth">
              <Link to="/login" className="nav-link">Log In</Link>
              <Button to="/register" variant="primary">Sign Up</Button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
