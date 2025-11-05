
// import React, { useState, useEffect } from 'react';
// import '../repo.css';
// import { useLocation, useNavigate, Link } from 'react-router-dom';
// import axios from 'axios';
// import { useAnalysis } from '../AnalysisContext';

// function RepoAnalysis() {
//   const [repos, setRepos] = useState([]);
//   const [repo, setRepo] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const location = useLocation();
//   const { owner, name } = location.state || {};
//   const navigate = useNavigate();
//   const { analysisData, setAnalysisData } = useAnalysis();

//   useEffect(() => {
//     axios.get('http://localhost:5000/api/github/repos', { withCredentials: true })
//       .then(response => {
//         setRepos(response.data);
//       })
//       .catch(err => {
//         console.error('Error fetching repos:', err.response?.data || err.message);
//         setError('Failed to fetch repositories. Please log in again.');
//       });
//   }, []);

//   const handleSelectRepo = (owner, name) => {
//     navigate('/repo-analysis', { state: { owner, name } });
//   };

//   function refreshPage() {
//     window.location.reload(false);
//   }

//   useEffect(() => {
//     if (owner && name) {
//       setLoading(true);
//       axios.get(`http://localhost:5000/api/github/repo/${owner}/${name}`, { withCredentials: true })
//         .then(response => {
//           setAnalysisData(response.data); // Save to global state
//           setRepo(response.data.repo);
//           setLoading(false);
//         })
//         .catch(err => {
//           console.error('Error fetching code analysis:', err.response?.data || err.message);
//           setError(`Failed to fetch code analysis: ${err.response?.data?.error || err.message}`);
//           setLoading(false);
//         });
//     }
//   }, [owner, name, setAnalysisData]);

//   const handleAssignIssues = async () => {
//     if (!analysisData || analysisData.issues.length === 0) {
//       alert("No issues to assign.");
//       return;
//     }

//     try {
//       const response = await axios.post(
//         'http://localhost:5000/api/assign-issues',
//         {
//           issues: analysisData.issues,
//           repoName: analysisData.repo
//         },
//         {
//           withCredentials: true
//         }
//       );
//       alert(response.data.message);
//     } catch (err) {
//       console.error("Error assigning issues:", err);
//       alert("Failed to assign issues. Please try again.");
//     }
//   };

//   return (
//     <div>
//       <header className="navbar">
//         <div className="logo">S <span>Site Vital</span></div>
//         <nav className="nav-links">
//           <Link to="/">Home</Link>
//           <Link to="/dashboard">Dashboard</Link>
//         </nav>
//       </header>
//       <div className="repo-selector">
//         <h1>Select a Repository</h1>
//         {loading && <p>Loading repositories...</p>}
//         {error && <p style={{ color: 'red' }}>{error}</p>}
//         <ul className="task-list">
//           {repos.map(repo => (
//             <li key={repo.id}>
//               <button onClick={() =>
//                 handleSelectRepo(repo.owner.login, repo.name)}>
//                 {repo.full_name}
//               </button>
//             </li>
//           ))}
//         </ul>
//       </div>
//       {analysisData && (
//         <main className="repo-container">
//           <div className="repo-results-card">
//             <h2>Analysis Results for {repo}</h2>
//             <div className="repo-score-main">
//               {analysisData.performanceScore}
//             </div>
//             <div className="repo-metrics">
//               <div className="repo-metric-card">
//                 <span className="metric-score">{analysisData.performanceScore}</span>
//                 <span className="metric-label">Performance</span>
//               </div>
//               <div className="repo-metric-card">
//                 <span className="metric-score">{analysisData.accessibilityScore}</span>
//                 <span className="metric-label">Accessibility</span>
//               </div>
//               <div className="repo-metric-card">
//                 <span className="metric-score">{analysisData.seoScore || 'N/A'}</span>
//                 <span className="metric-label">SEO</span>
//               </div>
//               <div className="repo-metric-card">
//                 <span className="metric-score">{analysisData.codeHealthScore || 'N/A'}</span>
//                 <span className="metric-label">Code Health</span>
//               </div>
//             </div>

//             <div className="repo-issues">
//               <h3>Issues Found</h3>
//               {analysisData.issues.length > 0 ? (
//                 <ul>
//                   {analysisData.issues.map((issue, index) => (
//                     <li key={index}>
//                       <strong>{issue.title}</strong>: {issue.description}
//                     </li>
//                   ))}
//                 </ul>
//               ) : (
//                 <p>No major issues found. Great job!</p>
//               )}
//               <p>
//                 <button onClick={handleAssignIssues}>Assign as Tasks</button>
//               </p>
//               <p>
//                 <Link to="/dashboard">Go to Dashboard</Link>
//               </p>
//             </div>
//           </div>
//           <div className="code-analysis">
//             <h1>Code Analysis Suggestions</h1><br /><hr /><br />
//             <pre style={{ whiteSpace: 'pre-wrap', overflowY: 'auto', fontFamily: 'Segoe UI, sans-serif', fontSize: '16px' }}>
//               {analysisData.suggestions}
//             </pre>
//             <p>
//               <br /><button onClick={refreshPage}>Analyze Another Repo</button>
//             </p>
//           </div>
//         </main>
//       )}

//       <footer className="footer">
//         <p>&copy; 2025 Site Vital. All rights reserved.</p>
//       </footer>
//     </div>
//   );
// }

// export default RepoAnalysis;

// import React, { useState, useEffect } from 'react';
// import '../repo.css';
// import { useLocation, useNavigate, Link } from 'react-router-dom';
// import axios from 'axios';
// import { useAnalysis } from '../AnalysisContext';

// function RepoAnalysis() {
//   const [repos, setRepos] = useState([]);
//   const [repo, setRepo] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const location = useLocation();
//   const { owner, name } = location.state || {};
//   const navigate = useNavigate();
//   const { analysisData, setAnalysisData } = useAnalysis();

//   useEffect(() => {
//     axios.get('http://localhost:5000/api/github/repos', { withCredentials: true })
//       .then(response => {
//         setRepos(response.data);
//       })
//       .catch(err => {
//         console.error('Error fetching repos:', err.response?.data || err.message);
//         setError('Failed to fetch repositories. Please log in again.');
//       });
//   }, []);

//   const handleSelectRepo = (owner, name) => {
//     navigate('/repo-analysis', { state: { owner, name } });
//   };

//   function refreshPage() {
//     window.location.reload(false);
//   }

//   useEffect(() => {
//     if (owner && name) {
//       setLoading(true);
//       axios.get(`http://localhost:5000/api/github/repo/${owner}/${name}`, { withCredentials: true })
//         .then(response => {
//           setAnalysisData(response.data); // Save to global state
//           setRepo(response.data.repo);
//           setLoading(false);
//         })
//         .catch(err => {
//           console.error('Error fetching code analysis:', err.response?.data || err.message);
//           setError(`Failed to fetch code analysis: ${err.response?.data?.error || err.message}`);
//           setLoading(false);
//         });
//     }
//   }, [owner, name, setAnalysisData]);

//   const handleAssignIssues = async () => {
//     if (!analysisData || analysisData.issues.length === 0) {
//       alert("No issues to assign.");
//       return;
//     }

//     try {
//       const response = await axios.post(
//         'http://localhost:5000/api/assign-issues',
//         {
//           issues: analysisData.issues,
//           repoName: analysisData.repo
//         },
//         {
//           withCredentials: true
//         }
//       );
//       alert(response.data.message);
//       // Add the redirection here
//       navigate('/gamified');
//     } catch (err) {
//       console.error("Error assigning issues:", err);
//       alert("Failed to assign issues. Please try again.");
//     }
//   };

//   return (
//     <div>
//       <header className="navbar">
//         <Link to="/" className="logo">
//           <img src="/vite.svg"  alt="icon" className='logo-icon'/>
//           <span>Site Vital</span>
//         </Link>
//         <nav className="nav-links">
//           <Link to="/dashboard">Dashboard</Link>
//         </nav> 
//       </header>
//       <div className="repo-selector">
//         <h1>Select a Repository</h1>
//         {loading && <p>Loading repositories...</p>}
//         {error && <p style={{ color: 'red' }}>{error}</p>}
//         <ul className="task-list">
//           {repos.map(repo => (
//             <li key={repo.id}>
//               <button onClick={() =>
//                 handleSelectRepo(repo.owner.login, repo.name)}>
//                 {repo.full_name}
//               </button>
//             </li>
//           ))}
//         </ul>
//       </div>
//       {analysisData && (
//         <main className="repo-container">
//           <div className="repo-results-card">
//             <h2>Analysis Results for {repo}</h2>
//             <div className="repo-score-main">
//               {analysisData.performanceScore}
//             </div>
//             <div className="repo-metrics">
//               <div className="repo-metric-card">
//                 <span className="metric-score">{analysisData.performanceScore}</span>
//                 <span className="metric-label">Performance</span>
//               </div>
//               <div className="repo-metric-card">
//                 <span className="metric-score">{analysisData.accessibilityScore}</span>
//                 <span className="metric-label">Accessibility</span>
//               </div>
//               <div className="repo-metric-card">
//                 <span className="metric-score">{analysisData.seoScore || 'N/A'}</span>
//                 <span className="metric-label">SEO</span>
//               </div>
//               <div className="repo-metric-card">
//                 <span className="metric-score">{analysisData.codeHealthScore || 'N/A'}</span>
//                 <span className="metric-label">Code Health</span>
//               </div>
//             </div>

//             <div className="repo-issues">
//               <h3>Issues Found</h3>
//               {analysisData.issues.length > 0 ? (
//                 <ul>
//                   {analysisData.issues.map((issue, index) => (
//                     <li key={index}>
//                       <strong>{issue.title}</strong>: {issue.description}
//                     </li>
//                   ))}
//                 </ul>
//               ) : (
//                 <p>No major issues found. Great job!</p>
//               )}
//               <p>
//                 <button onClick={handleAssignIssues}>Assign as Tasks</button>
//               </p>
//               <p>
//                 <Link to="/dashboard">Go to Dashboard</Link>
//               </p>
//             </div>
//           </div>
//           <div className="code-analysis">
//             <h1>Code Analysis Suggestions</h1><br /><hr /><br />
//             <pre style={{ whiteSpace: 'pre-wrap', overflowY: 'auto', fontFamily: 'Segoe UI, sans-serif', fontSize: '16px' }}>
//               {analysisData.suggestions}
//             </pre>
//             <p>
//               <br /><button onClick={refreshPage}>Analyze Another Repo</button>
//             </p>
//           </div>
//         </main>
//       )}

//       <footer className="footer">
//         <p>&copy; 2025 Site Vital. All rights reserved.</p>
//       </footer>
//     </div>
//   );
// }

// export default RepoAnalysis;

import React, { useState, useEffect } from 'react';
import '../repo.css';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAnalysis } from '../AnalysisContext';
import LoadingBar from 'react-top-loading-bar'; // Import the LoadingBar component
function RepoAnalysis() {
  const [repos, setRepos] = useState([]);
  const [repo, setRepo] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(0); // Add state for the loading bar
  const location = useLocation();
  const { owner, name } = location.state || {};
  const navigate = useNavigate();
  const { analysisData, setAnalysisData } = useAnalysis();
  const [open, setOpen] = useState(false);


  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Please log in first to access repositories.');
      setLoading(false);
      setProgress(100);
      return;
    }

    setProgress(30); // Start the loading bar
    axios.get('http://localhost:5000/api/github/repos', { 
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(response => {
        setRepos(response.data);
        setProgress(100); // Complete the loading bar on success
      })
      .catch(err => {
        console.error('Error fetching repos:', err.response?.data || err.message);
        setError('Failed to fetch repositories. Please log in again.');
        setProgress(100); // Complete the loading bar on error
      });
  }, []);

  const handleSelectRepo = (owner, name) => {
    navigate('/repo-analysis', { state: { owner, name } });
  };

  function refreshPage() {
    window.location.reload(false);
  }

  useEffect(() => {
    if (owner && name) {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Please log in first to analyze repositories.');
        setLoading(false);
        setProgress(100);
        return;
      }

      setLoading(true);
      setProgress(30); // Start loading bar for the repo analysis request
      axios.get(`http://localhost:5000/api/github/repo/${owner}/${name}`, { 
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(response => {
          setAnalysisData(response.data);
          setRepo(response.data.repo);
          setLoading(false);
          setProgress(100); // Complete loading bar on success
        })
        .catch(err => {
          console.error('Error fetching code analysis:', err.response?.data || err.message);
          setError(`Failed to fetch code analysis: ${err.response?.data?.error || err.message}`);
          setLoading(false);
          setProgress(100); // Complete loading bar on error
        });
    }
  }, [owner, name, setAnalysisData]);

  const handleAssignIssues = async () => {
    if (!analysisData || analysisData.issues.length === 0) {
      alert("No issues to assign.");
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        'http://localhost:5000/api/assign-issues',
        {
          issues: analysisData.issues,
          repoName: analysisData.repo
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      alert(response.data.message);
      navigate('/gamified');
    } catch (err) {
      console.error("Error assigning issues:", err);
      alert("Failed to assign issues. Please try again.");
    }
  };
  const avgScore= analysisData ? Math.round(
    (Number(analysisData.performanceScore || 0) +
     Number(analysisData.accessibilityScore || 0) +
     Number(analysisData.seoScore || 0) +
     Number(analysisData.codeHealthScore || 0)) / 4
  ) : 0;
  return (
    <div className='app-container-1'>
      <div className='content-wrapper'>
      <LoadingBar
        color='#f11946'
        progress={progress}
        onLoaderFinished={() => setProgress(0)}
      />

      <header className="navbar">
          <Link to="/" className="logo">
            <img src="/SV_logo.png"  alt="icon" className='logo-icon'/>
            <span>Site Vital</span>
          </Link>
        <nav className="nav-links">
          <Link to="/dashboard">Dashboard</Link>
        </nav>
      </header>
      <div className="repo-selector">
        <button className="dropdown-toggle" onClick={() => setOpen(!open)}>
        Select Repository ▾ 
        </button>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {open && (
        <ul className="repo-list">
          {repos.map(repo => (
            <li key={repo.id}>
              <button onClick={() => 
                handleSelectRepo(repo.owner.login, repo.name) }>
                {repo.full_name}
              </button>
            </li>
          ))}
        </ul>
        )}
      </div>
      {analysisData && (
        <main className="repo-container">
          <div className="repo-results-card">
            <h2>Analysis Results for {repo}</h2>
            <div className="repo-score-main">
              {avgScore}
            </div>
            <div className="repo-metrics">
              <div className="repo-metric-card">
                <span className="metric-score">{analysisData.performanceScore}</span>
                <span className="metric-label">Performance</span>
              </div>
              <div className="repo-metric-card">
                <span className="metric-score">{analysisData.accessibilityScore}</span>
                <span className="metric-label">Accessibility</span>
              </div>
              <div className="repo-metric-card">
                <span className="metric-score">{analysisData.seoScore || 'N/A'}</span>
                <span className="metric-label">SEO</span>
              </div>
              <div className="repo-metric-card">
                <span className="metric-score">{analysisData.codeHealthScore || 'N/A'}</span>
                <span className="metric-label">Code Health</span>
              </div>
            </div>

            <div className="repo-issues">
              <h3>Issues Found</h3>
              {analysisData.issues.length > 0 ? (
                <ul>
                  {analysisData.issues.map((issue, index) => (
                    <li key={index}>
                      <strong>{issue.title}</strong>: {issue.description}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No major issues found. Great job!</p>
              )}

              <p className='more'>
                <Link to="/dashboard">Go to Dashboard</Link>
              </p>
            </div>
          </div>
          <div className="code-analysis">
            <h1>Code Analysis Suggestions</h1><br /><hr /><br />
            <pre style={{ whiteSpace: 'pre-wrap', overflowY: 'auto', fontFamily: 'Segoe UI, sans-serif', fontSize: '16px' }}>
              {analysisData.suggestions}
            </pre>
            <p>
              <br /><button onClick={refreshPage}>Analyze Another Repo</button>
            </p>
          </div>
        </main>
      )}
      </div>
      <footer className="footer">
        <p>&copy; 2025 Site Vital. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default RepoAnalysis;