import React, { useEffect, useState } from "react";
import api from "../../services/api";
import Card from "../../components/Card/Card";
import "./Registrations.scss";
import { toast } from "react-toastify";
import { FaUserCheck, FaUsers, FaCalendarAlt, FaPlus, FaUser, FaCalendar } from "react-icons/fa";

const Registrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [users, setUsers] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [form, setForm] = useState({
    userId: "",
    eventId: "",
  });

  // ✅ Fetch all registrations
  const fetchRegistrations = async () => {
    try {
      setLoading(true);
      const res = await api.get("/registrations");
      setRegistrations(res.data);
    } catch (err) {
      toast.error("Failed to fetch registrations!");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch users and events for dropdowns
  const fetchUsersAndEvents = async () => {
    try {
      const [userRes, eventRes] = await Promise.all([
        api.get("/users"),
        api.get("/events"),
      ]);
      setUsers(userRes.data);
      setEvents(eventRes.data);
    } catch (err) {
      toast.error("Failed to load users or events!");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchRegistrations();
    fetchUsersAndEvents();
  }, []);

  // ✅ Handle registration creation
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.userId || !form.eventId) {
      toast.warning("Please select both user and event!");
      return;
    }

    try {
      await api.post("/registrations", {
        user: { id: form.userId },
        event: { id: form.eventId },
      });
      toast.success("🎉 User registered successfully!");
      setForm({ userId: "", eventId: "" });
      setIsFormVisible(false);
      fetchRegistrations();
    } catch (err) {
      toast.error("❌ Error creating registration!");
      console.error(err);
    }
  };

  // ✅ Handle delete registration
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this registration?"))
      return;
    try {
      await api.delete(`/registrations/${id}`);
      toast.info("🗑️ Registration deleted!");
      fetchRegistrations();
    } catch (err) {
      toast.error("❌ Error deleting registration!");
      console.error(err);
    }
  };

  const getEventById = (id) => events.find(event => event.id === id);
  const getUserById = (id) => users.find(user => user.id === id);

  return (
    <div className="registrations-page">
      {/* Animated Background */}
      <div className="page-background">
        <div className="bg-shape shape-1"></div>
        <div className="bg-shape shape-2"></div>
        <div className="bg-shape shape-3"></div>
      </div>

      <div className="registrations-container">
        {/* Header Section */}
        <div className="page-header" data-aos="fade-down">
          <div className="header-content">
            <div className="header-icon">
              <FaUserCheck />
            </div>
            <div className="header-text">
              <h1>📝 Manage Registrations</h1>
              <p>Register users for campus events</p>
            </div>
          </div>
          <div className="header-stats">
            <div className="stat-card">
              <FaUserCheck className="stat-icon" />
              <span className="stat-count">{registrations.length}</span>
              <span className="stat-label">Total Registrations</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="actions-section" data-aos="fade-up">
          <button 
            className={`add-registration-btn ${isFormVisible ? 'active' : ''}`}
            onClick={() => setIsFormVisible(!isFormVisible)}
          >
            <FaPlus className="btn-icon" />
            <span className="btn-text">
              {isFormVisible ? 'Cancel' : 'New Registration'}
            </span>
            <div className="btn-shine"></div>
          </button>
        </div>

        {/* Registration Form */}
        <div className={`form-container ${isFormVisible ? 'visible' : ''}`} data-aos="fade-up">
          <form className="registration-form" onSubmit={handleSubmit}>
            <div className="form-header">
              <h3>Create New Registration</h3>
              <div className="form-decoration"></div>
            </div>

            <div className="form-grid">
              <div className="input-group">
                <label>
                  <FaUser className="label-icon" />
                  Select User
                </label>
                <div className="input-wrapper">
                  <FaUser className="input-icon" />
                  <select
                    value={form.userId}
                    onChange={(e) => setForm({ ...form, userId: e.target.value })}
                    required
                    className="form-select"
                  >
                    <option value="">Choose a user...</option>
                    {users.map((user) => (
                      <option key={user.id} value={user.id}>
                        {user.name} ({user.email})
                      </option>
                    ))}
                  </select>
                  <div className="input-focus"></div>
                </div>
              </div>

              <div className="input-group">
                <label>
                  <FaCalendar className="label-icon" />
                  Select Event
                </label>
                <div className="input-wrapper">
                  <FaCalendarAlt className="input-icon" />
                  <select
                    value={form.eventId}
                    onChange={(e) => setForm({ ...form, eventId: e.target.value })}
                    required
                    className="form-select"
                  >
                    <option value="">Choose an event...</option>
                    {events.map((event) => (
                      <option key={event.id} value={event.id}>
                        {event.title} - {new Date(event.date).toLocaleDateString()}
                      </option>
                    ))}
                  </select>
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
                <FaUserCheck className="submit-icon" />
                Register User
              </button>
            </div>
          </form>
        </div>

        {/* Registrations List */}
        <div className="registrations-content">
          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Loading registrations...</p>
            </div>
          ) : registrations.length === 0 ? (
            <div className="empty-state" data-aos="zoom-in">
              <div className="empty-icon">📝</div>
              <h3>No Registrations Found</h3>
              <p>Get started by creating your first registration</p>
              <button 
                className="empty-action-btn"
                onClick={() => setIsFormVisible(true)}
              >
                <FaPlus />
                Create First Registration
              </button>
            </div>
          ) : (
            <div className="registrations-grid">
              {registrations.map((registration, index) => {
                const user = getUserById(registration.user?.id);
                const event = getEventById(registration.event?.id);
                
                return (
                  <div 
                    key={registration.id} 
                    className="registration-card-wrapper"
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                  >
                    <Card
                      title={user?.name || "Unknown User"}
                      subtitle={user?.email || "No email"}
                      description={
                        <div className="registration-description">
                          <div className="event-info">
                            <strong>Event:</strong> {event?.title || "Unknown Event"}
                          </div>
                          {event?.category && (
                            <div className="event-category">
                              <span className="category-badge">{event.category}</span>
                            </div>
                          )}
                        </div>
                      }
                      footer={
                        <div className="registration-footer">
                          <span className="footer-item">
                            <FaCalendarAlt className="footer-icon" />
                            {event?.date ? new Date(event.date).toLocaleDateString() : "N/A"}
                          </span>
                          <span className="footer-item">
                            <FaUsers className="footer-icon" />
                            {event?.location || "N/A"}
                          </span>
                        </div>
                      }
                      onDelete={() => handleDelete(registration.id)}
                      variant={index % 4 === 0 ? "primary" : index % 4 === 1 ? "success" : index % 4 === 2 ? "warning" : "default"}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Registrations;