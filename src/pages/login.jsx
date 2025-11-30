import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:8080/validate', {
        email,
        password,
      });

      if (response.data.status === 'success') {
        localStorage.setItem("id", response.data.id);
        localStorage.setItem("username", response.data.username);
        localStorage.setItem("email", response.data.email);
        localStorage.setItem("gender", response.data.gender);
        localStorage.setItem("address", response.data.address);
        localStorage.setItem("isPremium", response.data.isPremium);
        localStorage.setItem("role", response.data.role);

        navigate(response.data.redirect);
      } else {
        setErrorMessage('Invalid email or password');
      }
    } catch (error) {
      console.error(error);
      setErrorMessage('Server error');
    }
  };

  return (
    <div style={containerStyle}>
      <h2>Login</h2>

      <form onSubmit={handleSubmit} style={formStyle}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={inputStyle}
        />

        <button type="submit" style={buttonStyle}>Login</button>
      </form>

      {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}

      {/* Register Redirect */}
      <p style={{ marginTop: "15px" }}>
        Don't have an account?{" "}
        <span
          onClick={() => navigate("/register")}
          style={{ color: "#1DB954", cursor: "pointer", fontWeight: "bold" }}
        >
          Register
        </span>
      </p>
    </div>
  );
};

const containerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100vh',
  background: '#121212',
  color: 'white',
  fontFamily: 'Poppins, sans-serif',
};

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '15px',
  width: '300px',
};

const inputStyle = {
  padding: '10px',
  borderRadius: '5px',
  border: 'none',
  fontSize: '16px',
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
};

export default Login;
