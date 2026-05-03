import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const userEmail = sessionStorage.getItem("userEmail") || "Guest";

  const handleSignOut = () => {
    sessionStorage.removeItem("userEmail");
    navigate("/login");
  };

  const profiles = [
    { name: "User 1", color: "#e50914" },
    { name: "User 2", color: "#0071eb" },
    { name: "User 3", color: "#e5b109" },
  ];

  return (
    <div className="dashboard-page">
      {/* Navbar */}
      <nav className="dashboard-nav">
        <span className="netflix-logo">NETFLIX</span>
        <div className="nav-right">
          <span className="user-email">{userEmail}</span>
          <button className="signout-btn" onClick={handleSignOut}>
            Sign Out
          </button>
        </div>
      </nav>

      {/* Main content */}
      <main className="dashboard-main">
        <h2 className="welcome-text">Who's watching?</h2>

        <div className="profiles-row">
          {profiles.map((profile) => (
            <div className="profile-card" key={profile.name}>
              <div
                className="profile-avatar"
                style={{ backgroundColor: profile.color }}
              >
                {profile.name.charAt(0)}
              </div>
              <span className="profile-name">{profile.name}</span>
            </div>
          ))}
        </div>

        <div className="dashboard-info">
          <p>✅ You are successfully logged in.</p>
          <p className="info-sub">This is a dummy dashboard page.</p>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
