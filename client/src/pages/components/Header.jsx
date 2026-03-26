import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaBars, FaTimes } from "react-icons/fa";
import defaultProfileImg from "../../assets/images/profile.png";
import "../../styles/headerStyles.css";

const Header = () => {
  const { currentUser } = useSelector((state) => state.user);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <Link to="/" className="nav-logo">
          <svg className="logo-plane" width="28" height="28" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="28" cy="12" r="10" fill="#FCD34D" opacity="0.8"/>
            <path d="M8 20L28 8L24 20L28 32L8 20Z" fill="#0EA5E9"/>
            <ellipse cx="20" cy="20" rx="18" ry="3" fill="#06B6D4" opacity="0.6"/>
          </svg>
          <span className="logo-text-travel">Travel</span>
          <span className="logo-text-bee">BEE</span>
          <svg className="logo-bee-icon" width="35" height="35" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="25" cy="28" rx="10" ry="12" fill="#FCD34D"/>
            <rect x="20" y="20" width="10" height="3" rx="1.5" fill="#1F2937"/>
            <rect x="20" y="26" width="10" height="3" rx="1.5" fill="#1F2937"/>
            <rect x="20" y="32" width="10" height="3" rx="1.5" fill="#1F2937"/>
            <circle cx="25" cy="16" r="6" fill="#FCD34D"/>
            <circle cx="22" cy="15" r="2" fill="#1F2937"/>
            <circle cx="28" cy="15" r="2" fill="#1F2937"/>
            <circle cx="22" cy="15" r="0.8" fill="white"/>
            <circle cx="28" cy="15" r="0.8" fill="white"/>
            <path d="M25 18C23 18 22 19 22 19" stroke="#1F2937" strokeWidth="1" strokeLinecap="round"/>
            <ellipse cx="15" cy="24" rx="8" ry="12" fill="#7DD3FC" opacity="0.7" transform="rotate(-20 15 24)"/>
            <ellipse cx="35" cy="24" rx="8" ry="12" fill="#7DD3FC" opacity="0.7" transform="rotate(20 35 24)"/>
            <path d="M20 10L18 6" stroke="#1F2937" strokeWidth="2" strokeLinecap="round"/>
            <path d="M30 10L32 6" stroke="#1F2937" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </Link>

        {/* Desktop Navigation */}
        <nav className="nav-menu">
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
          >
            Home
          </Link>
          <Link 
            to="/search" 
            className={`nav-link ${isActive('/search') ? 'active' : ''}`}
          >
            Packages
          </Link>
          <Link 
            to="/about" 
            className={`nav-link ${isActive('/about') ? 'active' : ''}`}
          >
            About
          </Link>
          
          {/* User Profile/Login */}
          <div className="nav-profile">
            {currentUser ? (
              <Link
                to={`/profile/${currentUser.user_role === 1 ? "admin" : "user"}`}
                className="profile-link"
              >
                <img
                  src={currentUser.avatar || defaultProfileImg}
                  alt={currentUser.username}
                  className="profile-avatar"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = defaultProfileImg;
                  }}
                />
                <span className="profile-name">{currentUser.username}</span>
              </Link>
            ) : (
              <Link to="/login" className="login-btn">
                Login
              </Link>
            )}
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="mobile-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Mobile Navigation */}
        <nav className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className={`mobile-link ${isActive('/') ? 'active' : ''}`}
            onClick={toggleMenu}
          >
            Home
          </Link>
          <Link 
            to="/search" 
            className={`mobile-link ${isActive('/search') ? 'active' : ''}`}
            onClick={toggleMenu}
          >
            Packages
          </Link>
          <Link 
            to="/about" 
            className={`mobile-link ${isActive('/about') ? 'active' : ''}`}
            onClick={toggleMenu}
          >
            About
          </Link>
          
          {currentUser ? (
            <Link
              to={`/profile/${currentUser.user_role === 1 ? "admin" : "user"}`}
              className="mobile-profile"
              onClick={toggleMenu}
            >
              <img
                src={currentUser.avatar || defaultProfileImg}
                alt={currentUser.username}
                className="mobile-avatar"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = defaultProfileImg;
                }}
              />
              {currentUser.username}
            </Link>
          ) : (
            <Link to="/login" className="mobile-login" onClick={toggleMenu}>
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;