import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";

export default function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    gender: '',
    role: '',
    address: '',
    premium: false,  
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/register", formData); 
      alert("User registered successfully!");
      navigate("/");   
        } catch (err) {
      console.error("Registration failed:", err);
      alert("Registration failed!");
    }
  };

  return (
    <div style={containerStyle}>
      <div style={formContainer}>
        <h2 style={{ textAlign: "center" }}>Register</h2>

        <form onSubmit={handleSubmit} style={formStyle}>
          <label>User Name:</label>
          <input type="text" name="username" style={inputStyle}
            value={formData.username} onChange={handleChange} required />

          <label>Email:</label>
          <input type="email" name="email" style={inputStyle}
            value={formData.email} onChange={handleChange} required />

          <label>Password:</label>
          <input type="password" name="password" style={inputStyle}
            value={formData.password} onChange={handleChange} required />

          <label>Gender:</label>
          <div style={radioStyle}>
            <label><input type="radio" name="gender" value="male" onChange={handleChange} /> Male</label>
            <label><input type="radio" name="gender" value="female" onChange={handleChange} /> Female</label>
            <label><input type="radio" name="gender" value="others" onChange={handleChange} /> Others</label>
          </div>

          <label>Role:</label>
          <div style={radioStyle}>
            <label><input type="radio" name="role" value="admin" onChange={handleChange} /> Admin</label>
            <label><input type="radio" name="role" value="customer" onChange={handleChange} /> Customer</label>
          </div>

          <label>Address:</label>
          <textarea name="address" style={textareaStyle}
            value={formData.address} onChange={handleChange}></textarea>

          <label>Premium User:</label>
          <input type="checkbox" name="premium" checked={formData.premium} onChange={handleChange} /><br />

          <button type="submit" style={buttonStyle}>Register</button>
        </form>

      </div>
    </div>
  );
}

const containerStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '100vh',
  background: '#121212',
  color: 'white',
  fontFamily: 'Poppins, sans-serif',
};

const formContainer = {
  background: '#1e1e1e',
  padding: '28px',
  borderRadius: '10px',
  width: '350px',
  boxShadow: '0 0 15px rgba(0,0,0,0.6)',
};

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
};

const inputStyle = {
  padding: '10px',
  borderRadius: '5px',
  border: 'none',
  fontSize: '16px',
};

const textareaStyle = {
  padding: '10px',
  borderRadius: '5px',
  fontSize: '16px',
};

const radioStyle = {
  display: 'flex',
  justifyContent: 'space-between',
};

const buttonStyle = {
  padding: '10px',
  borderRadius: '5px',
  border: 'none',
  fontSize: '16px',
  fontWeight: '600',
  background: '#1DB954',
  color: 'white',
  cursor: 'pointer',
  marginTop: '10px',
};
