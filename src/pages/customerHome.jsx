import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const CustomerHome = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  useEffect(() => {
    if (!role) navigate("/login");
  }, [role, navigate]);

  const isPremium = role === "customer-premium";

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Welcome to Tune Hub</h1>
      <div style={linkContainerStyle}>
        {isPremium ? (
          <>
            <a href="/viewSongs" style={linkStyle}>
              🎵 View Songs
            </a>
            <a href="/viewPlaylist" style={linkStyle}>
              📃 View Playlists
            </a>
          </>
        ) : (
          <a href="/pay" style={linkStyle}>
            💎 Get Premium
          </a>
        )}

        {/* Logout button */}
        <button
          style={buttonStyle}
          onClick={() => {
            localStorage.clear();
            navigate("/login");
          }}
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );
};

// Styles
const containerStyle = {
  fontFamily: "'Poppins', sans-serif",
  background: "#121212",
  color: "white",
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
};

const titleStyle = {
  color: "#1DB954",
  marginBottom: "20px",
};

const linkContainerStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "15px",
};

const linkStyle = {
  display: "inline-block",
  width: "220px",
  padding: "12px 20px",
  fontSize: "18px",
  fontWeight: "600",
  textDecoration: "none",
  textAlign: "center",
  color: "white",
  background: "#1DB954",
  borderRadius: "8px",
  transition: "all 0.3s ease",
  boxShadow: "0 4px 10px rgba(29, 185, 84, 0.3)",
};

const buttonStyle = {
  ...linkStyle,
  border: "none",
  cursor: "pointer",
};

export default CustomerHome;
