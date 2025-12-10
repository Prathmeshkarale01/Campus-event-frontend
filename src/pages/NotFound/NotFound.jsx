import React from "react";
import { Link } from "react-router-dom";
import "./NotFound.scss";
import { FaHome, FaArrowLeft, FaSearch, FaRocket } from "react-icons/fa";

const NotFound = () => {
  return (
    <div className="notfound-page">
      {/* Animated Background */}
      <div className="background-elements">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="floating-shape shape-4"></div>
      </div>

      {/* Main Content */}
      <div className="notfound-container">
        {/* Animated 404 Number */}
        <div className="error-number" data-aos="fade-down">
          <span className="digit">4</span>
          <div className="zero">
            <div className="inner-zero">
              <FaRocket className="rocket-icon" />
            </div>
          </div>
          <span className="digit">4</span>
        </div>

        {/* Error Message */}
        <div className="error-content" data-aos="fade-up" data-aos-delay="200">
          <h1 className="error-title">Lost in Space?</h1>
          <p className="error-description">
            Oops! The page you're looking for has been lost in the digital cosmos. 
            It might have been moved, deleted, or never existed in the first place.
          </p>
          
          {/* Animated Search Bar */}
          <div className="search-simulation" data-aos="fade-up" data-aos-delay="400">
            <div className="search-bar">
              <FaSearch className="search-icon" />
              <span className="search-text">Searching for the missing page...</span>
              <div className="search-loading">
                <div className="loading-dot"></div>
                <div className="loading-dot"></div>
                <div className="loading-dot"></div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons" data-aos="fade-up" data-aos-delay="600">
            <Link to="/" className="action-btn primary">
              <FaHome className="btn-icon" />
              <span>Back to Home</span>
            </Link>
            <button 
              className="action-btn secondary" 
              onClick={() => window.history.back()}
            >
              <FaArrowLeft className="btn-icon" />
              <span>Go Back</span>
            </button>
          </div>

          {/* Quick Links */}
          <div className="quick-links" data-aos="fade-up" data-aos-delay="800">
            <p>While you're here, check out these pages:</p>
            <div className="links-grid">
              <Link to="/events" className="quick-link">
                <FaRocket className="link-icon" />
                <span>Events</span>
              </Link>
              <Link to="/users" className="quick-link">
                <FaRocket className="link-icon" />
                <span>Users</span>
              </Link>
              <Link to="/registrations" className="quick-link">
                <FaRocket className="link-icon" />
                <span>Registrations</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Astronaut */}
        <div className="floating-astronaut" data-aos="fade-left" data-aos-delay="1000">
          <div className="astronaut">
            <div className="helmet">
              <div className="visor"></div>
            </div>
            <div className="body"></div>
            <div className="arm left-arm"></div>
            <div className="arm right-arm"></div>
            <div className="leg left-leg"></div>
            <div className="leg right-leg"></div>
          </div>
        </div>
      </div>

      {/* Stars Background */}
      <div className="stars">
        {[...Array(50)].map((_, i) => (
          <div 
            key={i} 
            className="star"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default NotFound;