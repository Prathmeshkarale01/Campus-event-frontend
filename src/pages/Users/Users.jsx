import React, { useEffect, useState } from "react";
import api from "../../services/api";
import Card from "../../components/Card/Card";
import "./Users.scss";
import { toast } from "react-toastify";
import { FaSearch, FaUserPlus, FaUsers, FaEnvelope, FaUser } from "react-icons/fa";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
  });
  const [isFormVisible, setIsFormVisible] = useState(false);


  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      toast.error("Failed to fetch users!");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ✅ Handle add user
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/users", form);
      toast.success("🎉 User added successfully!");
      setForm({ name: "", email: "" });
      setIsFormVisible(false);
      fetchUsers();
    } catch (err) {
      toast.error("❌ Error adding user!");
      console.error(err);
    }
  };

  // ✅ Handle delete user
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await api.delete(`/users/${id}`);
      toast.info("🗑️ User deleted!");
      fetchUsers();
    } catch (err) {
      toast.error("❌ Error deleting user!");
      console.error(err);
    }
  };

  // ✅ Handle search users
  const handleSearch = async (e) => {
    const keyword = e.target.value;
    if (keyword.trim() === "") {
      fetchUsers();
      return;
    }
    try {
      const res = await api.get(`/users/search?keyword=${keyword}`);
      setUsers(res.data);
    } catch (err) {
      toast.error("❌ Error searching users!");
      console.error(err);
    }
  };

  return (
    <div className="users-page">
      {/* Animated Background */}
      <div className="page-background">
        <div className="bg-circle circle-1"></div>
        <div className="bg-circle circle-2"></div>
        <div className="bg-circle circle-3"></div>
      </div>

      <div className="users-container">
        {/* Header Section */}
        <div className="page-header" data-aos="fade-down">
          <div className="header-content">
            <div className="header-icon">
              <FaUsers />
            </div>
            <div className="header-text">
              <h1>👥 Manage Users</h1>
              <p>Add, search, and manage campus event users</p>
            </div>
          </div>
          <div className="header-stats">
            <div className="stat-card">
              <FaUser className="stat-icon" />
              <span className="stat-count">{users.length}</span>
              <span className="stat-label">Total Users</span>
            </div>
          </div>
        </div>

        {/* Search and Actions Section */}
        <div className="actions-section" data-aos="fade-up">
          <div className="search-container">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search by name or email..."
              className="search-bar"
              onChange={handleSearch}
            />
          </div>
          
          <button 
            className={`add-user-btn ${isFormVisible ? 'active' : ''}`}
            onClick={() => setIsFormVisible(!isFormVisible)}
          >
            <FaUserPlus className="btn-icon" />
            <span className="btn-text">Add New User</span>
            <div className="btn-shine"></div>
          </button>
        </div>

        {/* Add User Form with Animation */}
        <div className={`form-container ${isFormVisible ? 'visible' : ''}`} data-aos="fade-up">
          <form className="user-form" onSubmit={handleSubmit}>
            <div className="form-header">
              <h3>Create New User</h3>
              <div className="form-decoration"></div>
            </div>
            
            <div className="input-group">
              <div className="input-wrapper">
                <FaUser className="input-icon" />
                <input
                  type="text"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="form-input"
                />
                <div className="input-focus"></div>
              </div>
            </div>

            <div className="input-group">
              <div className="input-wrapper">
                <FaEnvelope className="input-icon" />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="form-input"
                />
                <div className="input-focus"></div>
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
                <FaUserPlus className="submit-icon" />
                Add User
              </button>
            </div>
          </form>
        </div>

        {/* Users List */}
        <div className="users-content">
          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Loading users...</p>
            </div>
          ) : users.length === 0 ? (
            <div className="empty-state" data-aos="zoom-in">
              <div className="empty-icon">👥</div>
              <h3>No Users Found</h3>
              <p>Get started by adding your first user</p>
              <button 
                className="empty-action-btn"
                onClick={() => setIsFormVisible(true)}
              >
                <FaUserPlus />
                Add First User
              </button>
            </div>
          ) : (
            <div className="users-grid">
              {users.map((user, index) => (
                <div 
                  key={user.id} 
                  className="user-card-wrapper"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <Card
                    title={user.name}
                    subtitle={user.email}
                    description={`User ID: ${user.id}`}
                    footer={`Joined: ${new Date().toLocaleDateString()}`}
                    onDelete={() => handleDelete(user.id)}
                    variant={index % 3 === 0 ? "primary" : index % 3 === 1 ? "success" : "warning"}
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

export default Users;