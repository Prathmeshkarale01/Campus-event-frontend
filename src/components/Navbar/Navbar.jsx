import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "./Navbar.scss";
import { FaBars, FaTimes, FaHome, FaCalendarAlt, FaUsers, FaClipboardList } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    closeMenu();
  }, [location]);

  const navItems = [
    { path: "/", label: "Home", icon: FaHome },
    { path: "/events", label: "Events", icon: FaCalendarAlt },
    { path: "/users", label: "Users", icon: FaUsers },
    { path: "/registrations", label: "Registrations", icon: FaClipboardList },
  ];

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""} ${menuOpen ? "menu-open" : ""}`}>
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-icon">🎓</span>
          <span className="logo-text">CampusEvents</span>
          <div className="logo-glow"></div>
        </Link>

        {/* Mobile toggle icon */}
        <div className="menu-icon" onClick={toggleMenu}>
          <div className={`hamburger ${menuOpen ? "active" : ""}`}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        {/* Nav Links */}
        <ul className={`nav-menu ${menuOpen ? "active" : ""}`}>
          {navItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <li key={item.path} className="nav-item">
                <NavLink 
                  to={item.path} 
                  className={({ isActive }) => 
                    `nav-link ${isActive ? "active" : ""}`
                  }
                  onClick={closeMenu}
                >
                  <span className="nav-icon">
                    <IconComponent />
                  </span>
                  <span className="nav-text">{item.label}</span>
                  <span className="nav-slider"></span>
                  <span className="active-indicator"></span>
                </NavLink>
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Overlay */}
        <div 
          className={`mobile-overlay ${menuOpen ? "active" : ""}`} 
          onClick={closeMenu}
        ></div>
      </div>
    </nav>
  );
};

export default Navbar;