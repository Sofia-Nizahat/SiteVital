
// import './App.css';
// import { Link, useNavigate } from 'react-router-dom';
// import { useState, useEffect } from 'react';
// import controller from './assets/controller.png';
// import repoan from './assets/repoan.png';
// import playButton from './assets/play-button-circled.png';
// import axios from 'axios';

// function LandingPage() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const checkLoginStatus = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         if (token) {
//           // Validate token by calling /me endpoint
//           await axios.get('http://localhost:5000/api/user/me', {
//             headers: {
//               'Authorization': `Bearer ${token}`
//             }
//           });
//           setIsLoggedIn(true);
//         } else {
//           setIsLoggedIn(false);
//         }
//       } catch (error) {
//         // If the token is invalid or expired, clear it
//         localStorage.removeItem('token');
//         setIsLoggedIn(false);
//       }
//     };
//     checkLoginStatus();
//   }, []);

//   const handleGitHubConnect = () => {
//     if (isLoggedIn) {
//       // FIX: Send logged-in users to the repo selector.
//       // The RepoSelector page will then check for the GitHub token.
//       navigate('/repo-selector');
//     } else {
//       // If not logged in, initiate the GitHub OAuth flow for full auth
//       window.location.href = 'http://localhost:5000/auth/github';
//     }
//   };

//   const handleLogout = () => {
//     // 1. Clear the JWT token
//     localStorage.removeItem('token');
//     
//     // 2. Clear the state immediately to force re-render to guest view
//     setIsLoggedIn(false); 
//     
//     // 3. Navigate back to the landing page
//     navigate('/');
//   };

//   return (
//     <>
//       <header className="navbar">
//         <div className="logo">
//           <img src="/SV_logo.png"  alt="icon" className='logo-icon'/>
//           <span>Site Vital</span></div>
//         <nav className="nav-links">
//           <Link to="/faq">FAQ</Link>
//           
//           {/* Guest View: Shows Sign up/Log in */}
//           {!isLoggedIn && <Link to="/signup">Sign up</Link>}
//           {!isLoggedIn && <Link to="/login">Log in</Link>}
//           
//           {/* User View: Shows Profile Icon and Logout */}
//           {isLoggedIn && (
//             <Link to="/dashboard" className="profile-link" title="Dashboard">
//               <span style={{ fontSize: '24px' }}>👤</span>
//             </Link>
//           )}

//           {isLoggedIn && <button onClick={handleLogout} className="nav-link-btn">Log out</button>}
//         </nav>
//       </header>

//       <section className="hero">
//         <h1>Improve Your Code.<br />Level Up Your Skills.</h1>
//         <p>Submit your GitHub repositories for analysis, complete coding tasks, and watch tutorials to enhance your web-development skills.</p>
//         <div className="button-group">
//           <button className="github-btn" onClick={handleGitHubConnect}>
//             Connect GitHub
//           </button>
//         </div>
//       </section>

//       <section className="features">
//         <Link to="/repo-analysis" className="feature-box">
//           <img src={repoan} alt="Repo Icon" />
//           <h3>Repo Analysis</h3>
//           <p>Get reflection on your research and practical skills, showcasing tactics, and SEO.</p>
//         </Link>
//         <Link to="/gamified" className="feature-box">
//           <img src={controller} alt="Gamified Icon" />
//           <h3>Gamified Tasks</h3>
//           <p>Complete coding challenges and earn points and rewards.</p>
//         </Link>
//         <Link to="/tutorials" className="feature-box">
//           <img src={playButton} alt="Tutorial Icon" />
//           <h3>Tutorials</h3>
//           <p>Watch curated code tutorials to guide your learning journey.</p>
//         </Link>
//         
//       </section>
//       <footer className="page-footer">
//         <p>&copy; 2025 Site Vital. All rights reserved.</p>
//       </footer>
//       
//     </>
//   );
// }

// export default LandingPage;

import './App.css';
import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import controller from './assets/controller.png';
import repoan from './assets/repoan.png';
import playButton from './assets/play-button-circled.png';
import axios from 'axios';

function LandingPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          // Validate token by calling /me endpoint
          await axios.get('http://localhost:5000/api/user/me', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          setIsLoggedIn(true);
        } else {
          setIsLoggedIn(false);
        }
      } catch (error) {
        // If the token is invalid or expired, clear it
        localStorage.removeItem('token');
        setIsLoggedIn(false);
      }
    };
    checkLoginStatus();
  }, []);

  const handleGitHubConnect = () => {
    if (isLoggedIn) {
      // For logged-in users, initiate GitHub OAuth to link GitHub account
      // This will update their existing account with GitHub access
      window.location.href = 'http://localhost:5000/auth/github';
    } else {
      // If not logged in, initiate the GitHub OAuth flow for full auth
      window.location.href = 'http://localhost:5000/auth/github';
    }
  };

  const handleLogout = () => {
    // 1. Clear the JWT token
    localStorage.removeItem('token');
    
    // 2. Clear the state immediately to force re-render to guest view
    setIsLoggedIn(false); 
    
    // 3. Navigate back to the landing page
    navigate('/');
  };

  return (
    <>
      <header className="navbar">
        <div className="logo">
          <img src="/SV_logo.png"  alt="icon" className='logo-icon'/>
          <span>Site Vital</span></div>
        <nav className="nav-links">
          <Link to="/faq">FAQ</Link>
          
          {/* Guest View: Shows Sign up/Log in */}
          {!isLoggedIn && <Link to="/signup">Sign up</Link>}
          {!isLoggedIn && <Link to="/login">Log in</Link>}
          
          {/* User View: Shows Profile Icon and Logout */}
          {isLoggedIn && (
            <Link to="/dashboard" className="profile-link" title="Dashboard">
              <span style={{ fontSize: '24px' }}>👤</span>
            </Link>
          )}

          {isLoggedIn && <button onClick={handleLogout} className="nav-link-btn">Log out</button>}
        </nav>
      </header>

      <section className="hero">
        <h1>Improve Your Code.<br />Level Up Your Skills.</h1>
        <p>Submit your GitHub repositories for analysis, complete coding tasks, and watch tutorials to enhance your web-development skills.</p>
        <div className="button-group">
          <button className="github-btn" onClick={handleGitHubConnect}>
            Connect GitHub
          </button>
        </div>
      </section>

      <section className="features">
        <Link to="/repo-analysis" className="feature-box">
          <img src={repoan} alt="Repo Icon" />
          <h3>Repo Analysis</h3>
          <p>Get reflection on your research and practical skills, showcasing tactics, and SEO.</p>
        </Link>
        <Link to="/gamified" className="feature-box">
          <img src={controller} alt="Gamified Icon" />
          <h3>Gamified Tasks</h3>
          <p>Complete coding challenges and earn points and rewards.</p>
        </Link>
        <Link to="/tutorials" className="feature-box">
          <img src={playButton} alt="Tutorial Icon" />
          <h3>Tutorials</h3>
          <p>Watch curated code tutorials to guide your learning journey.</p>
        </Link>
        
      </section>
      <footer className="page-footer">
        <p>&copy; 2025 Site Vital. All rights reserved.</p>
      </footer>
      
    </>
  );
}

export default LandingPage;