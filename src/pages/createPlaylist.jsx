import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // ✅ Import navigation hook

const CreatePlaylist = () => {
  const [songs, setSongs] = useState([]);
  const [playlistName, setPlaylistName] = useState('');
  const [selectedSongs, setSelectedSongs] = useState([]);
  const navigate = useNavigate(); // ✅ Initialize navigate

  useEffect(() => {
    axios.get('http://localhost:8080/api/songs')
      .then((response) => {
        console.log("Fetched songs:", response.data);
        setSongs(response.data || []);
      })
      .catch((error) => {
        console.error("Error fetching songs:", error);
        setSongs([]);
      });
  }, []);

  const handleCheckboxChange = (songId) => {
    setSelectedSongs((prevSelected) =>
      prevSelected.includes(songId)
        ? prevSelected.filter((id) => id !== songId)
        : [...prevSelected, songId]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!playlistName.trim()) {
      alert("Please enter a playlist name.");
      return;
    }

    const playlistData = {
      name: playlistName,
      songIds: selectedSongs,
    };

    axios.post('http://localhost:8080/api/playlists', playlistData)
      .then((response) => {
        console.log("Playlist created successfully:", response.data);
        alert("Playlist created successfully!");
        setPlaylistName('');
        setSelectedSongs([]);
      })
      .catch((error) => {
        console.error("Error creating playlist:", error);
        alert("Error creating playlist. Please try again.");
      });
  };

  // ✅ Button click to go back to Admin Home
  const goToAdminHome = () => {
    navigate('/adminHome');
  };

  return (
    <div style={{ padding: '20px', background: '#121212', color: 'white', minHeight: '100vh' }}>
      <h2>Create New Playlist</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter playlist name"
          value={playlistName}
          onChange={(e) => setPlaylistName(e.target.value)}
          style={{
            padding: '10px',
            marginBottom: '20px',
            width: '100%',
            borderRadius: '5px',
            border: 'none',
            background: '#222',
            color: 'white'
          }}
        />

        <h3>Select Songs:</h3>
        {songs.length > 0 ? (
          songs.map((song) => (
            <div key={song.id}>
              <label>
                <input
                  type="checkbox"
                  checked={selectedSongs.includes(song.id)}
                  onChange={() => handleCheckboxChange(song.id)}
                />
                {song.name} - {song.artist}
              </label>
            </div>
          ))
        ) : (
          <p>No songs available.</p>
        )}

        <button
          type="submit"
          style={{
            marginTop: '20px',
            padding: '10px 20px',
            border: 'none',
            background: '#1DB954',
            color: 'white',
            borderRadius: '5px',
            cursor: 'pointer',
          }}
        >
          Create Playlist
        </button>
      </form>

      {/* ✅ New Button to go back to Admin Home */}
      <button
        onClick={goToAdminHome}
        style={{
          marginTop: '30px',
          padding: '10px 20px',
          border: 'none',
          background: '#333',
          color: 'white',
          borderRadius: '5px',
          cursor: 'pointer',
          display: 'block',
          width: '200px',
        }}
      >
        Back to Admin Home
      </button>
    </div>
  );
};

export default CreatePlaylist;
