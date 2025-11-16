import React from 'react';

const AdminHome = () => {
  const containerStyle = {
    fontFamily: "'Poppins', sans-serif",
    background: '#121212',
    color: 'white',
    textAlign: 'center',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  };

  const linkStyle = {
    display: 'block',
    width: '250px',
    textDecoration: 'none',
    fontSize: '18px',
    fontWeight: '600',
    padding: '12px',
    margin: '10px 0',
    color: 'white',
    background: '#1DB954',
    borderRadius: '8px',
    transition: 'all 0.3s ease-in-out',
    textAlign: 'center',
  };

  const hoverStyle = {
    background: '#17a247',
    transform: 'scale(1.05)',
    boxShadow: '0 0 10px rgba(0, 255, 0, 0.6)',
  };

  const handleMouseEnter = (e) => Object.assign(e.target.style, hoverStyle);
  const handleMouseLeave = (e) => Object.assign(e.target.style, linkStyle);

  return (
    <div style={containerStyle}>
      <h1>Admin Home</h1>
      <a href="/newSong" style={linkStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Add a new song</a>
      <a href="/viewSongs" style={linkStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>View all songs</a>
      <a href="/createPlaylist" style={linkStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Create Playlist</a>
      <a href="/viewPlaylist" style={linkStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>View all Playlists</a>
    </div>
  );
};

export default AdminHome;
