import React from "react";
import "./Home.scss";
import { Link } from "react-router-dom";
import { FaUsers, FaClipboardList, FaCalendarAlt, FaRocket, FaStar, FaArrowRight } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const Home = () => {
  React.useEffect(() => {
    AOS.init({ 
      duration: 1000, 
      once: true,
      easing: 'ease-out-cubic'
    });
  }, []);

  const features = [
    {
      icon: <FaCalendarAlt />,
      title: "Manage Events",
      description: "Create, edit, and manage upcoming campus events with powerful tools and real-time updates.",
      link: "/events",
      color: "#667eea",
      delay: "100"
    },
    {
      icon: <FaUsers />,
      title: "Manage Users",
      description: "View and maintain user profiles of students and organizers with advanced filtering.",
      link: "/users",
      color: "#ff6b6b",
      delay: "200"
    },
    {
      icon: <FaClipboardList />,
      title: "Registrations",
      description: "Track which users have registered for which events with detailed analytics.",
      link: "/registrations",
      color: "#4ecdc4",
      delay: "300"
    }
  ];

  return (
    <div className="home-page">
      {/* Animated Background Elements */}
      <div className="background-elements">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="floating-shape shape-4"></div>
      </div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content" data-aos="fade-up">
            <div className="hero-badge">
              <FaRocket className="badge-icon" />
              <span>Campus Event Platform</span>
            </div>
            
            <h1 className="hero-title">
              <span className="title-gradient">🎓 Campus Event</span>
              <span className="title-accent">Management System</span>
            </h1>
            
            <p className="hero-description">
              Streamline your college events — manage users, create events, and track registrations 
              effortlessly with our powerful and intuitive platform designed for modern campuses.
            </p>
            
            <div className="hero-actions">
              <Link to="/events" className="hero-btn primary">
                <span>Explore Events</span>
                <FaArrowRight className="btn-icon" />
              </Link>
              <Link to="/users" className="hero-btn secondary">
                View Users
              </Link>
            </div>

            {/* Stats */}
            <div className="hero-stats" data-aos="fade-up" data-aos-delay="400">
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Events Managed</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">2K+</div>
                <div className="stat-label">Active Users</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">98%</div>
                <div className="stat-label">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="hero-visual" data-aos="fade-left" data-aos-delay="300">
            <div className="visual-card card-1">
              <FaCalendarAlt />
              <span>Event Created</span>
            </div>
            <div className="visual-card card-2">
              <FaUsers />
              <span>User Registered</span>
            </div>
            <div className="visual-card card-3">
              <FaClipboardList />
              <span>Registration Complete</span>
            </div>
            <div className="floating-element"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Everything You Need to Manage Campus Events</h2>
            <p className="section-subtitle">
              Powerful tools designed specifically for educational institutions to streamline event management
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="feature-card"
                data-aos="fade-up"
                data-aos-delay={feature.delay}
                style={{ '--accent-color': feature.color }}
              >
                <div className="card-decoration">
                  <div className="decoration-dot dot-1"></div>
                  <div className="decoration-dot dot-2"></div>
                  <div className="decoration-dot dot-3"></div>
                </div>
                
                <div className="feature-icon">
                  {feature.icon}
                </div>
                
                <h3 className="feature-title">{feature.title}</h3>
                
                <p className="feature-description">{feature.description}</p>
                
                <Link to={feature.link} className="feature-link">
                  <span>Get Started</span>
                  <FaArrowRight className="link-icon" />
                </Link>
                
                <div className="card-glow"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section" data-aos="fade-up">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Transform Your Campus Events?</h2>
            <p className="cta-description">
              Join hundreds of educational institutions already using our platform to manage their events efficiently.
            </p>
            <div className="cta-actions">
              <Link to="/events" className="cta-btn primary">
                <span>Get Started Now</span>
                <FaRocket className="btn-icon" />
              </Link>
              <Link to="/registrations" className="cta-btn secondary">
                View Demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;