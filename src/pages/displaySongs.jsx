import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DisplaySongs = () => {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:8080/api/songs')
      .then(res => {
        console.log("Fetched songs:", res.data);
        setSongs(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching songs:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading songs...</p>;
  }

  return (
    <div style={{ background: '#121212', color: 'white', padding: '20px', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center' }}>🎵 Song List</h1>

      {songs.length > 0 ? (
        <table
          border="1"
          cellPadding="10"
          style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}
        >
          <thead>
            <tr style={{ background: '#1f1f1f' }}>
              <th>Name</th>
              <th>Artist</th>
              <th>Genre</th>
              <th>Play</th>
            </tr>
          </thead>
          <tbody>
            {songs.map((song, idx) => (
              <tr key={idx}>
                <td>{song.name}</td>
                <td>{song.artist}</td>
                <td>{song.genre}</td>
                <td>
                  <audio controls>
                    <source src={song.link} type="audio/mpeg" />
                    Your browser does not support the audio element.
                  </audio>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={{ textAlign: 'center' }}>No songs available 😔</p>
      )}
    </div>
  );
};

export default DisplaySongs;
