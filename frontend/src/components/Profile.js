import React, { useEffect, useState } from "react";
import { getProfile } from "../api";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // This runs every time the component mounts (like a page refresh)
  useEffect(() => {
    const token = localStorage.getItem("token");

    // If no token, redirect to login
    if (!token) {
      navigate("/login");
      return;
    }

    // Try to fetch the profile with the stored token
    getProfile(token)
      .then((res) => {
        setProfile(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Profile fetch error:", err);
        const status = err?.response?.status;
        const data = err?.response?.data;

        // If token expired or unauthorized, clear and redirect
        if (status === 401 || status === 403) {
          localStorage.removeItem("token");
          navigate("/login");
        } else {
          alert(
            `Failed to load profile. HTTP ${status || ""} ${
              data ? JSON.stringify(data) : ""
            }`
          );
        }
        setLoading(false);
      });
  }, [navigate]);

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // Show loading indicator while checking token/profile
  if (loading) {
    return <p>Loading your account...</p>;
  }

  // If profile fetch failed (token invalid), show fallback
  if (!profile) {
    return <p>Failed to load profile. Please log in again.</p>;
  }

  // Main profile page
  return (
    <div className="profile-container" style={{ textAlign: "center" }}>
      <h2>Welcome back, {profile.username}!</h2>

      <a className="chat-button" href="/chatbot">💬 Chat with your Dashboard Assistant</a>

      <button className="logout-button" onClick={handleLogout}>
        Log Out
      </button>
    </div>
  );
}

export default Profile;