import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <h1>Student Dashboard</h1>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </nav>
      
      <div className="dashboard-content">
        <div className="welcome-card">
          <h2>Welcome, {username}! 👋</h2>
          <p>You are successfully logged in to the Student Portal</p>
        </div>
        
        <div className="dashboard-grid">
          <div className="card">
            <h3>📚 Courses</h3>
            <p>View and manage your enrolled courses</p>
          </div>
          
          <div className="card">
            <h3>📊 Grades</h3>
            <p>Check your academic performance</p>
          </div>
          
          <div className="card">
            <h3>📝 Assignments</h3>
            <p>Submit and track your assignments</p>
          </div>
          
          <div className="card">
            <h3>🕐 Schedule</h3>
            <p>View your class timetable</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
