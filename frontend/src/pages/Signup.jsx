
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import gglsearch from '../assets/gglsearch.webp';
import mstlogo from '../assets/mstlogo.png';
import '../logsign.css';

function Signup() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await axios.post("http://localhost:5000/signup", { username, email, password });
      
      alert("User created successfully! Please log in.");
      navigate('/login');

    } catch (err) {
      console.error("Signup failed:", err.response ? err.response.data : err.message);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("An unknown error occurred. Please try again.");
      }
    }
  };

  const handleGitHubConnect = () => {
    window.location.href = 'http://localhost:5000/auth/github';
  };

  return (
    <div className="signncontainer">
      <div className="signnbox">
        <h1>Create Your Account</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="signnemail-input"
            placeholder="Choose a Username"
            onChange={(e) => setUsername(e.target.value)}
            value={username}
            required
          />
          <input
            type="email"
            className="signnemail-input"
            placeholder="Enter your Email Address"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
          />
          <input
            type="password"
            className="signnemail-input"
            placeholder="Enter your Password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            required
          />
          
          <button type="submit" className="signnbtn">
            Continue
          </button>
        </form>
        {error && <p className="error-message" style={{ color: 'red' }}>{error}</p>}
        <p style={{ textAlign: 'center', margin: '20px 0' }}>
          Already have an account? <Link to="/login">Log in</Link>
        </p>

        <div className="signndivider">
          <hr />
          <span>OR</span>
        </div>

        <button className="signnoauth-button" onClick={handleGitHubConnect}>
          <img src={gglsearch} alt="GitHub Logo" />
          Continue with GitHub
        </button>

        <div className="signnoauth-button">
          <img src={mstlogo} alt="Microsoft Logo" />
          Continue with Microsoft
        </div>
      </div>
    </div>
  );
}

export default Signup;