import React from "react";
import "./Footer.scss";
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart, FaArrowUp, FaCalendarAlt, FaUsers, FaRegMap } from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      {/* Animated Background */}
      <div className="footer-background">
        <div className="bg-shape shape-1"></div>
        <div className="bg-shape shape-2"></div>
        <div className="bg-shape shape-3"></div>
      </div>

      {/* Main Footer Content */}
      <div className="footer-main">
        <div className="footer-container">
          {/* Brand Section */}
          <div className="footer-brand" data-aos="fade-up">
            <div className="brand-logo">
              <FaCalendarAlt className="logo-icon" />
              <span className="logo-text">CampusConnect</span>
            </div>
            <p className="brand-tagline">
              Creating unforgettable campus experiences and bringing students together through amazing events.
            </p>
            <div className="social-links">
              <a href="https://github.com" className="social-link" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href="https://linkedin.com" className="social-link" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="mailto:contact@campusconnect.com" className="social-link" aria-label="Email">
                <FaEnvelope />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links" data-aos="fade-up" data-aos-delay="100">
            <h3 className="links-title">Quick Links</h3>
            <ul className="links-list">
              <li><a href="/events">Events</a></li>
              <li><a href="/users">Users</a></li>
              <li><a href="/registrations">Registrations</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>

          {/* Features */}
          <div className="footer-features" data-aos="fade-up" data-aos-delay="200">
            <h3 className="features-title">Features</h3>
            <ul className="features-list">
              <li>
                <FaCalendarAlt className="feature-icon" />
                <span>Event Management</span>
              </li>
              <li>
                <FaUsers className="feature-icon" />
                <span>User Profiles</span>
              </li>
              <li>
                <FaRegMap className="feature-icon" />
                <span>Registration Tracking</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter" data-aos="fade-up" data-aos-delay="300">
            <h3 className="newsletter-title">Stay Updated</h3>
            <p className="newsletter-text">
              Get the latest updates on campus events and activities.
            </p>
            <div className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="newsletter-input"
              />
              <button className="newsletter-btn">
                <FaEnvelope />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="footer-container">
          <div className="footer-copyright">
            <p>
              © {new Date().getFullYear()} CampusConnect. Made with{" "}
              <FaHeart className="heart-icon" /> for students worldwide.
            </p>
          </div>
          <div className="footer-actions">
            <button className="scroll-top" onClick={scrollToTop}>
              <FaArrowUp />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="floating-elements">
        <div className="floating-element element-1">🎓</div>
        <div className="floating-element element-2">🌟</div>
        <div className="floating-element element-3">🚀</div>
        <div className="floating-element element-4">💫</div>
      </div>
    </footer>
  );
};

export default Footer;