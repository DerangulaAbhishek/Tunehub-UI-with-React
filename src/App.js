import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/login.jsx';
import Register from './pages/register.jsx';
import AdminHome from './pages/adminHome.jsx';
import CustomerHome from './pages/customerHome.jsx';
import NewSong from './pages/newSong.jsx'; 
import DisplaySongs from './pages/displaySongs.jsx';
import Pay from './pages/pay.jsx';
import CreatePlaylist from './pages/createPlaylist.jsx';
import DisplayPlaylist from './pages/displayPlayLists.jsx';

const App = () => {
  const role = localStorage.getItem('role'); // ✅ Always get latest role

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminHome />} />
        <Route path="/customerHome" element={<CustomerHome role={role} />} />
        <Route path="/newSong" element={<NewSong />} /> 
        <Route path="/viewSongs" element={<DisplaySongs />} />
        <Route path="/pay" element={<Pay />} />
        <Route path="/createPlaylist" element={<CreatePlaylist />} />
        <Route path="/viewPlaylist" element={< DisplayPlaylist />} />
      </Routes>
    </Router>
  );
};

export default App;
