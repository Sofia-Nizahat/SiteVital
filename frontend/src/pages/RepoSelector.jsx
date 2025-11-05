import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import '../App.css';
const RepoSelector = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Please log in first to access repositories.');
      setLoading(false);
      return;
    }

    axios.get('http://localhost:5000/api/github/repos', { 
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(response => {
        setRepos(response.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching repos:', err.response?.data || err.message);
        const errorData = err.response?.data;
        if (errorData?.needsGitHubConnection) {
          setError('GitHub account not connected. Please connect your GitHub account to access repositories.');
        } else {
          setError('Failed to fetch repositories. Please log in again.');
        }
        setLoading(false);
      });
  }, []);

  const handleSelectRepo = (owner, name) => {
    navigate('/repo-analysis', { state: { owner, name } });
  };

  return (
    <div className="app-container-1">
      <header className="navbar">
        <Link to="/" className="logo">
            <img src="/SV_logo.png"  alt="icon" className='logo-icon'/>
            <span>Site Vital</span>
          </Link>
        <nav className="nav-links">
          <Link to="/faq">FAQ</Link>
          <Link to="/logout">Logout</Link>
        </nav>
      </header>
      <main className="repo-selector">
        <h1>Select a Repository</h1>
        {loading && <p>Loading repositories...</p>}
        {error && (
          <div style={{ textAlign: 'center', margin: '20px 0' }}>
            <p style={{ color: 'red' }}>{error}</p>
            {error.includes('GitHub account not connected') && (
              <div style={{ marginTop: '20px' }}>
                <a 
                  href="http://localhost:5000/auth/github" 
                  style={{ 
                    display: 'inline-block',
                    padding: '12px 24px',
                    backgroundColor: '#333',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '5px',
                    fontSize: '16px'
                  }}
                >
                  Connect with GitHub
                </a>
              </div>
            )}
          </div>
        )}
        {!error && !loading && (
          <ul className="repo-list">
            {repos.map(repo => (
              <li key={repo.id}>
                <button onClick={() => handleSelectRepo(repo.owner.login, repo.name)}>
                  {repo.full_name}
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>
      <footer className="footer">
        <p>&copy; 2025 Site Vital. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default RepoSelector;