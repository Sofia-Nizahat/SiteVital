import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation, Link } from 'react-router-dom';
import '../App.css';

const CodeAnalysis = () => {
  const [suggestions, setSuggestions] = useState('');
  const [repo, setRepo] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const location = useLocation();
  const { owner, name } = location.state || {};

  useEffect(() => {
    if (owner && name) {
      setLoading(true);
      axios.get(`http://localhost:5000/api/github/repo/${owner}/${name}`, { withCredentials: true })
        .then(response => {
          setSuggestions(response.data.suggestions);
          setRepo(response.data.repo);
          setLoading(false);
        })
        .catch(err => {
          console.error('Error fetching code analysis:', err.response?.data || err.message);
          setError(`Failed to fetch code analysis: ${err.response?.data?.error || err.message}`);
          setLoading(false);
        });
    }
  }, [owner, name]);

  return (
    <div className="app-container-1">
      <header className="navbar">
        <Link to= "/" className="logo">
          <img src="/SV_logo.png"  alt="icon" className='logo-icon'/>
          <span>Site Vital</span>
        </Link><nav className="nav-links">
          <Link to="/faq">FAQ</Link>
          <Link to="/logout">Logout</Link>
        </nav>
      </header>
      <main>
        <h1>Code Analysis for {repo || 'Repository'}</h1>
        {loading && <p>Loading analysis...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {suggestions ? (
          <pre style={{ whiteSpace: 'pre-wrap', maxHeight: '400px', overflowY: 'auto' }}>
            {suggestions}
          </pre>
        ) : (
          <p>No analysis available. Select a repository from the dashboard.</p>
        )}
        <p>
          <Link to="/repo-selector">Analyze Another Repo</Link>
        </p>
      </main>
      <footer className="footer">
        <p>&copy; 2025 Site Vital. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default CodeAnalysis;