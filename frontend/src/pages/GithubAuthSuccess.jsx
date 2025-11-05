import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function GitHubAuthSuccess() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const token = urlParams.get('token');
    
    if (token) {
      // Store the token in localStorage
      localStorage.setItem('token', token);
      
      // Redirect to repo analysis page
      navigate('/repo-analysis');
    } else {
      // No token found, redirect to login
      navigate('/login');
    }
  }, [location, navigate]);

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      fontSize: '18px'
    }}>
      Completing GitHub authentication...
    </div>
  );
}

export default GitHubAuthSuccess;
