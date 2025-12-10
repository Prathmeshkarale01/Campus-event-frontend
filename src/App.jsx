import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import Events from "./pages/Events/Events";
import Users from "./pages/Users/Users";
import Registrations from "./pages/Registrations/Registrations";
import NotFound from "./pages/NotFound/NotFound"; // ✅ import NotFound page
import "./App.scss";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <Router>
      {/* ✅ Global Navigation */}
      <Navbar />

      {/* ✅ Page Routing */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/users" element={<Users />} />
        <Route path="/registrations" element={<Registrations />} />

        {/* 🚨 404 Page — must be last */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* ✅ Toast Notifications */}
      <ToastContainer position="top-right" autoClose={2000} />

      {/* ✅ Global Footer */}
      <Footer />
    </Router>
  );
}

export default App;
