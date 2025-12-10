import React, { useState } from "react";
import "./Card.scss";

const Card = ({ title, subtitle, description, footer, onDelete, onEdit, variant = "default" }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`card-container card-${variant}`}
      data-aos="fade-up"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated Background Effect */}
      <div className="card-background-effect"></div>
      
      {/* Glow Effect */}
      <div className={`card-glow ${isHovered ? 'glow-active' : ''}`}></div>

      {/* Header Section */}
      <div className="card-header">
        <div className="card-title-wrapper">
          <h3 className="card-title">{title}</h3>
          {subtitle && (
            <span className="card-subtitle">
              {subtitle}
            </span>
          )}
        </div>
        <div className="card-decoration">
          <div className="decoration-dot"></div>
          <div className="decoration-dot"></div>
          <div className="decoration-dot"></div>
        </div>
      </div>

      {/* Description Section */}
      {description && (
        <div className="card-content">
          <p className="card-description">{description}</p>
          <div className="content-highlight"></div>
        </div>
      )}

      {/* Footer Section */}
      {footer && (
        <div className="card-footer">
          <div className="footer-content">
            {footer}
          </div>
          <div className="footer-decoration">
            <div className="footer-line"></div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      {(onDelete || onEdit) && (
        <div className="card-actions">
          {onEdit && (
            <button 
              className="action-btn edit-btn" 
              onClick={onEdit}
              aria-label="Edit"
            >
              <span className="btn-icon">✏️</span>
              <span className="btn-text">Edit</span>
              <div className="btn-shine"></div>
            </button>
          )}
          {onDelete && (
            <button 
              className="action-btn delete-btn" 
              onClick={onDelete}
              aria-label="Delete"
            >
              <span className="btn-icon">🗑️</span>
              <span className="btn-text">Delete</span>
              <div className="btn-shine"></div>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Card;