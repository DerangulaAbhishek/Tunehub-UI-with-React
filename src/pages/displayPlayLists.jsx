import React, { useEffect, useState } from "react";
import axios from "axios";

const DisplayPlaylist = () => {
  const [playlists, setPlaylists] = useState([]);
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);

  // Fetch all playlists
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/playlists")
      .then(res => setPlaylists(res.data))
      .catch(err => console.error(err));
  }, []);

  // Fetch a single playlist by ID
  const viewPlaylist = (id) => {
    axios
      .get(`http://localhost:8080/api/playlists/${id}`)
      .then(res => setSelectedPlaylist(res.data))
      .catch(err => console.error(err));
  };

  const backToList = () => setSelectedPlaylist(null);

  return (
    <div
      style={{
        textAlign: "center",
        padding: "20px",
        fontFamily: "'Poppins', sans-serif",
        background: "#121212",
        color: "white",
        minHeight: "100vh",
      }}
    >
      {!selectedPlaylist ? (
        <>
          <h1 style={{ color: "#1DB954", marginBottom: "20px" }}>
            All Playlists
          </h1>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {playlists.length === 0 ? (
              <p>No playlists found.</p>
            ) : (
              playlists.map(pl => (
                <li
                  key={pl.id}
                  style={{
                    marginBottom: "10px",
                    background: "rgba(0,255,0,0.1)",
                    padding: "15px 20px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    width: "50%",
                    margin: "10px auto",
                  }}
                  onClick={() => viewPlaylist(pl.id)}
                >
                  <span
                    style={{
                      color: "#1DB954",
                      fontSize: "18px",
                      fontWeight: "500",
                    }}
                  >
                    {pl.name}
                  </span>
                </li>
              ))
            )}
          </ul>
        </>
      ) : (
        <>
          <h1 style={{ color: "#1DB954", marginBottom: "20px" }}>
            {selectedPlaylist.name}
          </h1>
          <ul style={{ listStyle: "none", padding: 0, width: "80%", margin: "auto" }}>
            {selectedPlaylist.songs.length === 0 ? (
              <p>No songs in this playlist.</p>
            ) : (
              selectedPlaylist.songs.map(song => (
                <li
                  key={song.id}
                  style={{
                    marginBottom: "10px",
                    borderRadius: "5px",
                    background: "rgba(0,255,0,0.1)",
                    display: "grid",
                    gridTemplateColumns: "200px 1fr",
                    alignItems: "center",
                    gap: "20px",
                    padding: "10px 20px",
                    transition: "background 0.3s ease",
                    animation: "slideIn 0.8s ease-in-out",
                  }}
                >
                  <span
                    style={{
                      fontSize: "16px",
                      fontWeight: 500,
                      color: "white",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {song.name}
                  </span>
                  <audio controls style={{ width: "100%", height: "30px" }}>
                    <source src={song.link} type="audio/mpeg" />
                  </audio>
                </li>
              ))
            )}
          </ul>
          <button
            onClick={backToList}
            style={{
              marginTop: "20px",
              background: "#1DB954",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            ← Back to Playlists
          </button>
        </>
      )}

      <style>{`
        li:hover { background: rgba(0,255,0,0.3); }
        @keyframes slideIn { from { transform: translateX(-50px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
      `}</style>
    </div>
  );
};

export default DisplayPlaylist;
