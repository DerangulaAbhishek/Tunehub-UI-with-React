import React, { useState } from 'react';
import axios from 'axios';

const NewSong = () => {
  const [song, setSong] = useState({
    name: '',
    artist: '',
    genre: '',
    link: '',
  });

  const handleChange = (e) => {
    setSong({
      ...song,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/addSong', song); // adjust your endpoint if needed
      alert('Song added successfully!');
      setSong({ name: '', artist: '', genre: '', link: '' });
    } catch (error) {
      console.error('Error adding song:', error);
      alert('Failed to add song');
    }
  };

  const styles = {
    body: {
      fontFamily: "'Poppins', sans-serif",
      background: '#121212',
      color: 'white',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
    },
    container: {
      background: '#000',
      padding: '40px',
      borderRadius: '12px',
      boxShadow: '0 0 15px rgba(0, 255, 0, 0.5)',
      textAlign: 'center',
      width: '350px',
      animation: 'fadeIn 1s ease-in-out',
    },
    heading: {
      marginBottom: '20px',
      fontSize: '24px',
    },
    inputGroup: {
      margin: '15px 0',
      textAlign: 'left',
    },
    label: {
      display: 'block',
      fontSize: '14px',
      color: '#b3b3b3',
      marginBottom: '5px',
    },
    input: {
      width: '100%',
      padding: '12px',
      border: 'none',
      borderRadius: '6px',
      background: '#222',
      color: 'white',
      fontSize: '16px',
      outline: 'none',
    },
    button: {
      width: '100%',
      padding: '12px',
      background: '#1DB954',
      border: 'none',
      borderRadius: '6px',
      color: 'white',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      marginTop: '20px',
    },
  };

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <h2 style={styles.heading}>Add a New Song</h2>
        <form onSubmit={handleSubmit}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Song Name:</label>
            <input
              type="text"
              name="name"
              value={song.name}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Song Artist:</label>
            <input
              type="text"
              name="artist"
              value={song.artist}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Song Genre:</label>
            <input
              type="text"
              name="genre"
              value={song.genre}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Song Link:</label>
            <input
              type="text"
              name="link"
              value={song.link}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <button type="submit" style={styles.button}>ADD SONG</button>
        </form>
      </div>
    </div>
  );
};

export default NewSong;
