import React, { useState } from 'react';
import axios from 'axios';

export default function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    gender: '',
    role: '',
    address: '',
    is_premium: false,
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
      const response = await axios.post("http://localhost:8080/Register", formData);
      alert("User registered successfully!");
      console.log(response.data);
    } catch (err) {
      console.error("Registration failed:", err);
      alert("Registration failed!");
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>User Name:</label>
        <input type="text" name="username" value={formData.username} onChange={handleChange} required /><br />

        <label>Email:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required /><br />

        <label>Password:</label>
        <input type="password" name="password" value={formData.password} onChange={handleChange} required /><br />

        <label>Gender:</label>
        <input type="radio" name="gender" value="male" onChange={handleChange} /> Male
        <input type="radio" name="gender" value="female" onChange={handleChange} /> Female
        <input type="radio" name="gender" value="others" onChange={handleChange} /> Other<br />

        <label>Role:</label>
        <input type="radio" name="role" value="admin" onChange={handleChange} /> Admin
        <input type="radio" name="role" value="customer" onChange={handleChange} /> Customer<br />

        <label>Address:</label>
        <textarea name="address" value={formData.address} onChange={handleChange}></textarea><br />

        <label>Premium:</label>
        <input type="checkbox" name="is_premium" checked={formData.is_premium} onChange={handleChange} /><br />

        <input type="submit" value="Register" />
      </form>
    </div>
  );
}
