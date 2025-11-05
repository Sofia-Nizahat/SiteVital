

// import React, { useEffect, useState } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import axios from 'axios';
// import '../dashboard.css';
// import '../App.css';
// import { useAnalysis } from '../AnalysisContext';

// function Dashboard() {
//   const [tasks, setTasks] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const location = useLocation();
//   const { owner, name } = location.state || {};
  
//   // NEW: Fetch assignedIssues and the full user object from the global context
//   const { analysisData, assignedIssues, user } = useAnalysis(); 

//   useEffect(() => {
//     // We keep the fetch for general tasks separate.
//     axios.get('http://localhost:5000/api/tasks')
//       .then(res => setTasks(res.data))
//       .catch(err => console.error('Error fetching tasks:', err));
      
//       // Removed: Redundant fetchAssignedIssues function.
//   }, []); 

//   const topIssues = analysisData?.issues ? analysisData.issues.slice(0, 3) : [];
  
//   return (
//     <div className="app-container-1">
//       <header className="navbar">
//       <Link to= "/" className="logo">
//         <img src="/SV_logo.png"  alt="icon" className='logo-icon'/>
//         <span>Site Vital</span></Link>
//         <nav className="nav-links">
//           <Link to="/faq">FAQ</Link>
//           <Link to="/logout">Logout</Link>
//         </nav>
//       </header>

//       <main className="dashboard container">
//         {/* Updated greeting to use context user data */}
//         <h2 className="dashboard-title">Welcome, {user?.username || 'Coder'}!</h2> 
//         <div className="dashboard-grid">
      
//           <section className="card-1">
//             <h3>Assigned Tasks</h3>
//             <ul className="task-list">
//                 {assignedIssues.length > 0 ? (
//                     assignedIssues.map((task, index) => (
//                         <li key={index}>
//                             <span>{task.title}</span>
//                             <span className="status-1">{task.status}</span>
//                         </li>
//                     ))
//                 ) : (
//                     <li>No tasks assigned yet.</li>
//                 )}
//             </ul>
//             <p className="more">
//               <Link to="/gamified">View More</Link>
//             </p>
//           </section>

//           {/* ... (rest of the dashboard content) ... */}

//           <section className="card-1">
//             <h3>Code Analysis Results {analysisData?.repo && `for ${analysisData.repo}`}</h3>
//             {analysisData?.suggestions ? (
//               <>
//                 <pre style={{ whiteSpace: 'pre-wrap', maxHeight: '200px', overflowY: 'auto' }}>
//                   {analysisData.suggestions}
//                 </pre>
//                 <p className="more">
//                   <Link to="/repo-analysis" state={{ owner, name }}>View Detailed Analysis</Link>
//                 </p>
//               </>
//             ) : (
//               <p className="more">
//                 <span>Select a repository to see code analysis.{' '}</span>
//                 <Link 
//                 to="/repo-selector">Choose a repo
//                 </Link>
//               </p>
//             )}
//             <p className="more">
//               <Link to="/repo-selector">Analyze Another Repo</Link>
//             </p>
//           </section>

        
//           <section className="card-1">
//             <h3>Suggested Tutorials</h3>
//             <ul className="tutorial-list">
//               <li>
//                 <strong>HTML SEO</strong> Optimize Your Site<br />
//                 <small>Run these SEO audits.</small>
//                 <div>
//                   <a href="https://www.youtube.com/watch?v=gKGtX4PNu0g" target="_blank" rel="noopener noreferrer"><span>Watch this tutorial</span></a>
//                 </div>
//               </li>
//               <li>
//                 <strong>Improve Site Performance</strong> with preloading<br />
//                 <small>Slow responding ThirdParty scripts.</small>
//                 <div>
//                  <a href="https://www.youtube.com/watch?v=5u2UJUv4R-k&t=90s" target="_blank" rel="noopener noreferrer"><span>Watch this tutorial</span></a>
//                 </div>
//               </li>
//               <li>
//                 <strong>Web Accessibility Tips</strong> for Beginners<br />
//                 <small>Web elements need better structure.</small>
//                 <div>
//                   <a href="https://www.youtube.com/watch?v=oevmyvJPMEc" target="_blank" rel="noopener noreferrer"><span>Watch this tutorial</span></a>
//                 </div>
//               </li>
//             </ul>
//             <p className="more">
//               <Link to="/tutorials">View More</Link>
//             </p>
//           </section>

        
//           <section className="card-1">
//             <h3>Top Issues to Fix</h3>
//             {analysisData ? (
//               topIssues.length > 0 ? (
//                 <ul className="issue-list">
//                   {topIssues.map((issue, index) => (
//                     <li key={index}>
//                       <strong>{issue.title}</strong>
//                       <br />
//                       <small>{issue.description}</small>
//                     </li>
//                   ))}
//                 </ul>
//               ) : (
//                 <p>No major issues found. Great job!</p>
//               )
//             ) : (
//               <p>Select a repository to see code analysis.</p>
//             )}
//             <p className="more">
//               <Link to="/repo-analysis">View All Issues</Link>
//             </p>
//           </section>
//         </div>
//       </main>

//       <footer className="footer">
//         <p>&copy; 2025 Site Vital. All rights reserved.</p>
//       </footer>
//     </div>
//   );
// }

// export default Dashboard;

import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import '../dashboard.css';
import '../App.css';
import { useAnalysis } from '../AnalysisContext';

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const location = useLocation();
  const { owner, name } = location.state || {};
  
  // Consuming data from the context
  const { analysisData, assignedIssues, user, loading, error } = useAnalysis(); 

  useEffect(() => {
    // Only fetch the general task list, as user tasks are in context
    axios.get('http://localhost:5000/api/tasks')
      .then(res => setTasks(res.data))
      .catch(err => console.error('Error fetching tasks:', err));
  }, []); 
  
  // Debug logging to help identify the issue
  console.log('Dashboard - assignedIssues:', assignedIssues);
  console.log('Dashboard - user:', user);
  console.log('Dashboard - loading:', loading);
  console.log('Dashboard - error:', error);
  const topIssues = analysisData?.issues ? analysisData.issues.slice(0, 3) : [];
  
  return (
    <div className="app-container-1">
      <header className="navbar">
      <Link to= "/" className="logo">
        <img src="/SV_logo.png"  alt="icon" className='logo-icon'/>
        <span>Site Vital</span></Link>
        <nav className="nav-links">
          <Link to="/faq">FAQ</Link>
          <Link to="/logout">Logout</Link>
        </nav>
      </header>

      <main className="dashboard container">
        <h2 className="dashboard-title">Welcome, {user?.username || 'Coder'}!</h2> 
        <div className="dashboard-grid">
      
          <section className="card-1">
            <h3>Assigned Tasks</h3>
            {loading ? (
              <p>Loading your tasks...</p>
            ) : error ? (
              <div>
                <p style={{ color: 'red' }}>Error loading tasks: {error}</p>
                <p style={{ fontSize: '0.9em', color: '#666' }}>
                  This might be due to authentication issues. Try logging out and back in.
                </p>
              </div>
            ) : (
              <ul className="tasks-list">
                  {assignedIssues && assignedIssues.length > 0 ? (
                      assignedIssues.map((task, index) => (
                          <li key={index}>
                              <span>{task.title}</span>
                              <span className="status-1">{task.status}</span>
                          </li>
                      ))
                  ) : (
                      <li>
                        No tasks assigned yet. 
                        <br />
                        <Link to="/repo-analysis" style={{ color: '#007bff', fontSize: '0.9em' }}>
                          Go to Repo Analysis
                        </Link> to analyze a repository and get tasks!
                      </li>
                  )}
              </ul>
            )}
            <p className="more">
              <Link to="/gamified">View More</Link>
            </p>
          </section>

          
          <section className="card-1">
            <h3>Code Analysis Results {analysisData?.repo && `for ${analysisData.repo}`}</h3>
            {analysisData?.suggestions ? (
              <>
                <pre style={{ whiteSpace: 'pre-wrap', maxHeight: '200px', overflowY: 'auto' }}>
                  {analysisData.suggestions}
                </pre>
                <p className="more">
                  <Link to="/repo-analysis" state={{ owner, name }}>View Detailed Analysis</Link>
                </p>
              </>
            ) : (
              <p className="more">
                <span>Select a repository to see code analysis.{' '}</span>
                <Link 
                to="/repo-analysis">Choose a repo
                </Link>
              </p>
            )}
            <p className="more">
              <Link to="/repo-analysis">Analyze Another Repo</Link>
            </p>
          </section>

        
          <section className="card-1">
            <h3>Suggested Tutorials</h3>
            <ul className="tutorial-list">
              <li>
                <strong>HTML SEO</strong> Optimize Your Site<br />
                <small>Run these SEO audits.</small>
                <div>
                  <a href="https://www.youtube.com/watch?v=gKGtX4PNu0g" target="_blank" rel="noopener noreferrer"><span>Watch this tutorial</span></a>
                </div>
              </li>
              <li>
                <strong>Improve Site Performance</strong> with preloading<br />
                <small>Slow responding ThirdParty scripts.</small>
                <div>
                 <a href="https://www.youtube.com/watch?v=5u2UJUv4R-k&t=90s" target="_blank" rel="noopener noreferrer"><span>Watch this tutorial</span></a>
                </div>
              </li>
              <li>
                <strong>Web Accessibility Tips</strong> for Beginners<br />
                <small>Web elements need better structure.</small>
                <div>
                  <a href="https://www.youtube.com/watch?v=oevmyvJPMEc" target="_blank" rel="noopener noreferrer"><span>Watch this tutorial</span></a>
                </div>
              </li>
            </ul>
            <p className="more">
              <Link to="/tutorials">View More</Link>
            </p>
          </section>

        
          <section className="card-1">
            <h3>Top Issues to Fix</h3>
            {analysisData ? (
              topIssues.length > 0 ? (
                <ul className="issue-list">
                  {topIssues.map((issue, index) => (
                    <li key={index}>
                      <strong>{issue.title}</strong>
                      <br />
                      <small>{issue.description}</small>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No major issues found. Great job!</p>
              )
            ) : (
              <p>Select a repository to see code analysis.</p>
            )}
            <p className="more">
              <Link to="/repo-analysis">View All Issues</Link>
            </p>
          </section>
        </div>
      </main>

      <footer className="footer">
        <p>&copy; 2025 Site Vital. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Dashboard;