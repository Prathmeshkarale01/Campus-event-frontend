import React, { useEffect, useState } from "react";
import api from "../../services/api";
import Card from "../../components/Card/Card";
import "./Events.scss";
import { toast } from "react-toastify";
import { FaCalendarAlt, FaMapMarkerAlt, FaTag, FaPlus, FaCalendarPlus } from "react-icons/fa";

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    date: "",
    category: "",
  });

  // ✅ Fetch all events
  const fetchEvents = async () => {
    try {
      setLoading(true);
      const res = await api.get("/events");
      setEvents(res.data);
    } catch (err) {
      toast.error("Failed to fetch events!");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // ✅ Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/events", form);
      toast.success("🎉 Event created successfully!");
      setForm({
        title: "",
        description: "",
        location: "",
        date: "",
        category: "",
      });
      setIsFormVisible(false);
      fetchEvents();
    } catch (err) {
      toast.error("❌ Error creating event!");
      console.error(err);
    }
  };

  // ✅ Handle delete event
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      await api.delete(`/events/${id}`);
      toast.info("🗑️ Event deleted!");
      fetchEvents();
    } catch (err) {
      toast.error("❌ Error deleting event!");
      console.error(err);
    }
  };

  const categories = [
    "Conference",
    "Workshop",
    "Seminar",
    "Social",
    "Sports",
    "Cultural",
    "Technical",
    "Other"
  ];

  return (
    <div className="events-page">
      {/* Animated Background */}
      <div className="page-background">
        <div className="bg-shape shape-1"></div>
        <div className="bg-shape shape-2"></div>
        <div className="bg-shape shape-3"></div>
      </div>

      <div className="events-container">
        {/* Header Section */}
        <div className="page-header" data-aos="fade-down">
          <div className="header-content">
            <div className="header-icon">
              <FaCalendarAlt />
            </div>
            <div className="header-text">
              <h1>🎉 Manage Events</h1>
              <p>Create and manage campus events</p>
            </div>
          </div>
          <div className="header-stats">
            <div className="stat-card">
              <FaCalendarAlt className="stat-icon" />
              <span className="stat-count">{events.length}</span>
              <span className="stat-label">Total Events</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="actions-section" data-aos="fade-up">
          <button 
            className={`add-event-btn ${isFormVisible ? 'active' : ''}`}
            onClick={() => setIsFormVisible(!isFormVisible)}
          >
            <FaCalendarPlus className="btn-icon" />
            <span className="btn-text">
              {isFormVisible ? 'Cancel' : 'Create New Event'}
            </span>
            <div className="btn-shine"></div>
          </button>
        </div>

        {/* Event Form */}
        <div className={`form-container ${isFormVisible ? 'visible' : ''}`} data-aos="fade-up">
          <form className="event-form" onSubmit={handleSubmit}>
            <div className="form-header">
              <h3>Create New Event</h3>
              <div className="form-decoration"></div>
            </div>

            <div className="form-grid">
              <div className="input-group">
                <label>Event Title</label>
                <div className="input-wrapper">
                  <FaCalendarAlt className="input-icon" />
                  <input
                    type="text"
                    placeholder="Enter event title"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    required
                    className="form-input"
                  />
                  <div className="input-focus"></div>
                </div>
              </div>

              <div className="input-group">
                <label>Category</label>
                <div className="input-wrapper">
                  <FaTag className="input-icon" />
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    required
                    className="form-input"
                  >
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  <div className="input-focus"></div>
                </div>
              </div>

              <div className="input-group">
                <label>Location</label>
                <div className="input-wrapper">
                  <FaMapMarkerAlt className="input-icon" />
                  <input
                    type="text"
                    placeholder="Event location"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    required
                    className="form-input"
                  />
                  <div className="input-focus"></div>
                </div>
              </div>

              <div className="input-group">
                <label>Date & Time</label>
                <div className="input-wrapper">
                  <FaCalendarAlt className="input-icon" />
                  <input
                    type="datetime-local"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    required
                    className="form-input"
                  />
                  <div className="input-focus"></div>
                </div>
              </div>

              <div className="input-group full-width">
                <label>Description</label>
                <div className="input-wrapper">
                  <textarea
                    placeholder="Describe your event..."
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="form-textarea"
                    rows="4"
                  />
                  <div className="input-focus"></div>
                </div>
              </div>
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                className="cancel-btn"
                onClick={() => setIsFormVisible(false)}
              >
                Cancel
              </button>
              <button type="submit" className="submit-btn">
                <FaPlus className="submit-icon" />
                Create Event
              </button>
            </div>
          </form>
        </div>

        {/* Events List */}
        <div className="events-content">
          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Loading events...</p>
            </div>
          ) : events.length === 0 ? (
            <div className="empty-state" data-aos="zoom-in">
              <div className="empty-icon">📅</div>
              <h3>No Events Found</h3>
              <p>Get started by creating your first event</p>
              <button 
                className="empty-action-btn"
                onClick={() => setIsFormVisible(true)}
              >
                <FaPlus />
                Create First Event
              </button>
            </div>
          ) : (
            <div className="events-grid">
              {events.map((event, index) => (
                <div 
                  key={event.id} 
                  className="event-card-wrapper"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <Card
                    title={event.title}
                    subtitle={event.category}
                    description={event.description}
                    footer={
                      <div className="event-footer">
                        <span className="footer-item">
                          <FaCalendarAlt className="footer-icon" />
                          {new Date(event.date).toLocaleDateString()}
                        </span>
                        <span className="footer-item">
                          <FaMapMarkerAlt className="footer-icon" />
                          {event.location}
                        </span>
                      </div>
                    }
                    onDelete={() => handleDelete(event.id)}
                    variant={index % 4 === 0 ? "primary" : index % 4 === 1 ? "success" : index % 4 === 2 ? "warning" : "default"}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Events;