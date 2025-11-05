//working
// import React, { useState, useEffect } from 'react';
// import '../gamified.css';
// import { Link } from 'react-router-dom';
// import axios from "axios";

// function Gamified() {
//   const [assignedIssues, setAssignedIssues] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchAssignedIssues = async () => {
//       try {
//         const response = await axios.get('http://localhost:5000/api/user/me', { withCredentials: true });
//         setAssignedIssues(response.data.user.assignedIssues);
//       } catch (err) {
//         console.error("Failed to fetch assigned issues:", err);
//         setError("Failed to load tasks. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchAssignedIssues();
//   }, []);

//   const handleCheck = (task) => {
//     alert("This feature is not yet complete.");
//   };

//   if (loading) return <div className="text-center text-lg mt-10">Loading tasks...</div>;
//   if (error) return <div className="text-center text-lg mt-10" style={{color: 'red'}}>{error}</div>;

//   return (
//     <>
//       <header>
//         <div className="header-left">Site Vital</div>
//         <div className="header-right">
//           <Link to="/" style={{ color: '#f8fafc', textDecoration: 'none' }}>Home</Link>
//           <Link to="/dashboard" style={{ color: '#f8fafc', textDecoration: 'none' }}>Dashboard</Link>
//         </div>
//       </header>

//       <section className="main-content">
//         <div className="tasks">
//           <h2>Assigned Tasks</h2>
//           {assignedIssues.length > 0 ? (
//             assignedIssues.map((task, index) => (
//               <div key={index} className={`task-item`}>
//                 <div className="task-label">
//                   <span className="font-bold">{task.title}</span>
//                   <p>{task.description}</p>
//                 </div>
//                 <div>
//                   <button onClick={() => handleCheck(task)}>Mark as Complete</button>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <p className="no-tasks">No tasks assigned yet.</p>
//           )}
//         </div>
//       </section>
//     </>
//   );
// }

// export default Gamified;


// import React, { useState, useEffect } from 'react';
// import '../gamified.css';
// import '../app.css';
// import { Link } from 'react-router-dom';
// import axios from 'axios';
// import images from '../assets/images.png';
// import accessa from '../assets/accessa.png';
// import accessibility from '../assets/accessability.png';

// // For simplicity, we'll map icons to task titles. You may need a more robust solution later.
// const taskIcons = {
//   'Add alt attributes to images': images,
//   "Improve website's accessibility": accessa,
//   'Fix accessibility issues': accessibility,
//   // Add other mappings as needed
// };

// // For simplicity, we'll assign XP based on the task title.
// const taskXP = {
//   'Add alt attributes to images': 50,
//   "Improve website's accessibility": 50,
//   'Fix accessibility issues': 50,
//   // Add other XP values as needed
// };

// function Gamified() {
//   const [assignedIssues, setAssignedIssues] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [totalXP, setTotalXP] = useState(0);
//   const [completedTasks, setCompletedTasks] = useState([]);

//   useEffect(() => {
//     const fetchAssignedIssues = async () => {
//       try {
//         const response = await axios.get('http://localhost:5000/api/user/me', { withCredentials: true });
//         setAssignedIssues(response.data.user.assignedIssues);
//       } catch (err) {
//         console.error("Failed to fetch assigned issues:", err);
//         setError("Failed to load tasks. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchAssignedIssues();
//   }, []);

//   const handleCheck = (task) => {
//     if (completedTasks.includes(task._id)) return; // Check if the task is already completed
    
//     // Check if the task has an associated XP value
//     const xpEarned = taskXP[task.title] || 0; 
//     setTotalXP((prev) => prev + xpEarned);
//     setCompletedTasks((prev) => [...prev, task._id]);
//     alert(`Task "${task.title}" completed! You earned ${xpEarned} XP!`);
//   };

//   const progress = Math.min((totalXP / 150) * 100, 100);

//   if (loading) return <div className="text-center text-lg mt-10">Loading tasks...</div>;
//   if (error) return <div className="text-center text-lg mt-10" style={{ color: 'red' }}>{error}</div>;

//   return (
//     <>
//       <header className="navbar">
//         <Link to="/" className="logo">
//         <img src="/SV_logo.png"  alt="icon" className='logo-icon'/>
//         <span>Site Vital</span>
//         </Link>
//         <div className="nav-links">
//           <Link to="/dashboard">Dashboard</Link>
//         </div>
//       </header>

//       <section className="heroG">
//         <h1>Complete Coding Tasks.<br />Earn Points and Badges.</h1>
//         <p>Solve real-world coding challenges to improve your web development skills.</p>
//       </section>

//       <section className="main-content">
//         <div>
//         <h2>Assigned Tasks</h2>
//         <div className="tasks">
//           {assignedIssues.length > 0 ? (
//             assignedIssues.map((task) => (
//               <div
//                 key={task._id}
//                 className={`task-item ${completedTasks.includes(task._id) ? 'completed' : ''}`}
//                 onClick={() => handleCheck(task)}
//               >
//                 <div className="task-label">
//                   <img src={taskIcons[task.title]} alt="task icon" />
//                   <span>{task.title}</span>
//                 </div>
//                 <span className="xp-tag">+{taskXP[task.title] || 0} XP</span>
//               </div>
//             ))
//           ) : (
//             <p className="no-tasks">No tasks assigned yet.</p>
//           )}
//         </div>
//         </div>

//         <div className="points">
//           <h2>Points & Badges</h2>
//           <div className="xp-score">{totalXP} XP</div>
//           <div className="progress-bar">
//             <div className="progress-fill" style={{ width: `${progress}%` }}></div>
//           </div>
//           <div className="badges">
//             <div className="badge"><div className="badge-icon">🛡️</div><div>First Fix</div></div>
//             <div className="badge"><div className="badge-icon">🚀</div><div>Bug Squasher</div></div>
//             <div className="badge"><div className="badge-icon">⭐</div><div>Site Master</div></div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }
// export default Gamified;



// //after changing login not working this one
import React, { useState, useEffect } from 'react';
import '../gamified.css';
import { Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import { useAnalysis } from '../AnalysisContext';
import images from '../assets/images.png';
import accessa from '../assets/accessa.png';
import accessibility from '../assets/accessability.png';

function Gamified() {
  // Use context data instead of local state
  const { assignedIssues, user, loading, error, analysisData } = useAnalysis();
  const location = useLocation();
  const [totalXP, setTotalXP] = useState(user?.points || 0);
  const [completedTasks, setCompletedTasks] = useState([]);
  
  // Get current repository from location state or analysis data
  const currentRepo = location.state?.repo || analysisData?.repo;
  
  // Filter tasks to show only those from the current repository
  const filteredTasks = assignedIssues.filter(task => {
    if (!currentRepo) return true; // Show all if no repo selected
    return task.repoName === currentRepo;
  });

  // Update local XP state if the user object changes
  useEffect(() => {
    if (user && user.points !== totalXP) {
      setTotalXP(user.points);
    }
  }, [user, totalXP]);

  // Debug logging
  console.log('Gamified - assignedIssues:', assignedIssues);
  console.log('Gamified - filteredTasks:', filteredTasks);
  console.log('Gamified - currentRepo:', currentRepo);
  console.log('Gamified - user:', user);
  console.log('Gamified - loading:', loading);
  console.log('Gamified - error:', error);

  // Helper function to get XP based on index
  const getTaskXP = (index) => {
    if (index === 0) {
      return 30; // First task gets 30 XP
    } else if (index === 1) {
      return 20; // Second task gets 20 XP
    } else {
      return 10; // All other tasks get 10 XP
    }
  };

  const handleCheck = async (task, index) => {
    if (completedTasks.includes(task._id)) return; // Check if the task is already completed
    
    const xpEarned = getTaskXP(index);

    try {
      // Call the backend to mark task as complete and update points
      const token = localStorage.getItem('token');
      await axios.post(
        'http://localhost:5000/api/tasks/complete', 
        { task: task, points: xpEarned }, 
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      // Update local state on success
      setTotalXP((prev) => prev + xpEarned);
      setCompletedTasks((prev) => [...prev, task._id]);
      alert(`Task "${task.title}" completed! You earned ${xpEarned} XP!`);

    } catch (err) {
      console.error("Failed to complete task:", err);
      alert("Failed to mark task complete. Please check the console.");
    }
  };

  const progress = Math.min((totalXP / 500) * 100, 100);

  if (loading) return <div className="text-center text-lg mt-10">Loading tasks...</div>;
  if (error) return <div className="text-center text-lg mt-10" style={{ color: 'red' }}>{error}</div>;

  return (
    <>
      <header className="navbar">
        <Link to="/" className="logo">
          <img src="/SV_logo.png" alt="icon" className='logo-icon'/>
          <span>Site Vital</span>
        </Link>
        <div className="nav-links">
         <Link to="/dashboard">Dashboard</Link>
        </div>
        </header>

      <section className="heroG">
        <h1>Complete Coding Tasks.<br />Earn Points and Badges.</h1>
        <p>Solve real-world coding challenges to improve your web development skills.</p>
      </section>

      <section className="main-content">
        <div className="tasks">
          <h2>Assigned Tasks {currentRepo && `for ${currentRepo}`}</h2>
          {loading ? (
            <p className="no-tasks">Loading your tasks...</p>
          ) : error ? (
            <div>
              <p style={{ color: 'red' }}>Error loading tasks: {error}</p>
              <p style={{ fontSize: '0.9em', color: '#666' }}>
                This might be due to authentication issues. Try logging out and back in.
              </p>
            </div>
          ) : filteredTasks && filteredTasks.length > 0 ? (
            filteredTasks.map((task, index) => (
              <div
                key={task._id || index}
                className={`task-item ${completedTasks.includes(task._id) ? 'completed' : ''}`}
                onClick={() => handleCheck(task, index)}
              >
                <div className="task-label">
                  <span>{task.title}</span>
                  <p style={{ fontSize: '0.8em', color: '#888', marginTop: '4px' }}>
                    Repository: {task.repoName || 'Unknown'}
                  </p>
                </div>
                <span className="xp-tag">+{getTaskXP(index)} XP</span>
              </div>
            ))
          ) : (
            <p className="no-tasks">
              {currentRepo ? 
                `No tasks assigned for repository: ${currentRepo}. Go to ` : 
                'No tasks assigned yet. Go to '
              }
              <Link to="/repo-analysis" style={{ color: '#007bff' }}>Repo Analysis</Link> 
              {currentRepo ? ' to analyze another repository and get tasks!' : ' to analyze a repository and get tasks!'}
            </p>
          )}
        </div>

        <div className="points">
          <h2>Points & Badges</h2>
          <div className="xp-score">{totalXP} XP</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <div className="badges">
            <div className="badge"><div className="badge-icon">🛡️</div><div>First Fix</div></div>
            <div className="badge"><div className="badge-icon">🚀</div><div>Bug Squasher</div></div>
            <div className="badge"><div className="badge-icon">⭐</div><div>Site Master</div></div>
          </div>
        </div>
      </section>
      <footer className="gamified-footer">
        <p>&copy; 2025 Site Vital. All rights reserved.</p>
      </footer>
    </>
  );
}

export default Gamified;

// import React, { useState, useEffect } from 'react';
// import '../gamified.css';
// import { Link } from 'react-router-dom';
// import axios from 'axios';
// import { useAnalysis } from '../AnalysisContext'; // NEW: Import context hook
// import images from '../assets/images.png';
// import accessa from '../assets/accessa.png';
// import accessibility from '../assets/accessability.png';

// function Gamified() {
//     // REMOVED: local assignedIssues state
//     // REMOVED: local loading/error states for user data
    
//     // NEW: Consume data from the global context
//     const { assignedIssues, user, loading, error, setAssignedIssues } = useAnalysis();

//     // Local states for game progress (Total XP should ideally come from user context later)
//     const [totalXP, setTotalXP] = useState(user?.points || 0); // Initialize with user's current points
//     const [completedTasks, setCompletedTasks] = useState([]);

//     // Update local XP state if the user object changes (e.g., after context loads)
//     useEffect(() => {
//         if (user && user.points !== totalXP) {
//             setTotalXP(user.points);
//         }
//     }, [user]);

//     // Helper function to get XP based on task
//     // NOTE: This logic is fine for the frontend, but the backend handles the definitive score.
//     const getTaskXP = (index) => {
//         if (index === 0) {
//             return 30; // First task gets 30 XP
//         } else if (index === 1) {
//             return 20; // Second task gets 20 XP
//         } else {
//             return 10; // All other tasks get 10 XP
//         }
//     };

//     const handleCheck = async (task, index) => {
//         if (completedTasks.includes(task._id)) return;
        
//         const xpEarned = getTaskXP(index);

//         try {
//             // CRITICAL FIX: Call the backend to permanently mark the task as complete and update XP
//             const token = localStorage.getItem('token');
//             await axios.post(
//                 'http://localhost:5000/api/tasks/complete', 
//                 { task: task, points: xpEarned }, 
//                 {
//                     headers: { Authorization: `Bearer ${token}` }
//                 }
//             );

//             // Frontend update on success
//             setTotalXP((prev) => prev + xpEarned);
//             setCompletedTasks((prev) => [...prev, task._id]);
            
//             // Optimistically update the context's assigned issues list
//             setAssignedIssues((prevIssues) => prevIssues.filter(issue => issue._id !== task._id));

//             alert(`Task "${task.title}" completed! You earned ${xpEarned} XP!`);

//         } catch (err) {
//             console.error("Failed to complete task:", err);
//             alert("Failed to mark task complete. Please check the console.");
//         }
//     };

//     const progress = Math.min((totalXP / 500) * 100, 100);

//     // Use context loading state
//     if (loading) return <div className="text-center text-lg mt-10">Loading tasks...</div>;
//     if (error) return <div className="text-center text-lg mt-10" style={{ color: 'red' }}>{error}</div>;

//     return (
//         <>
//             <header className="navbar">
//                 <Link to="/" className="logo">
//                     <img src="/SV_logo.png" alt="icon" className='logo-icon'/>
//                     <span>Site Vital</span>
//                 </Link>
//                 <div className="nav-links">
//                     <Link to="/dashboard">Dashboard</Link>
//                 </div>
//             </header>

//             <section className="heroG">
//                 <h1>Complete Coding Tasks.<br />Earn Points and Badges.</h1>
//                 <p>Solve real-world coding challenges to improve your web development skills.</p>
//             </section>

//             <section className="main-content">
//                 <div className="tasks">
//                     <h2>Assigned Tasks</h2>
//                     {assignedIssues.length > 0 ? (
//                         assignedIssues.map((task, index) => (
//                             <div
//                                 key={task._id}
//                                 className={`task-item ${completedTasks.includes(task._id) ? 'completed' : ''}`}
//                                 onClick={() => handleCheck(task, index)}
//                             >
//                                 <div className="task-label">
//                                     <span>{task.title}</span>
//                                 </div>
//                                 <span className="xp-tag">+{getTaskXP(index)} XP</span>
//                             </div>
//                         ))
//                     ) : (
//                         <p className="no-tasks">No tasks assigned yet. Go to <Link to="/repo-selector">Repo Analysis</Link> to find tasks.</p>
//                     )}
//                 </div>

//                 <div className="points">
//                     <h2>Points & Badges</h2>
//                     {/* Display XP from state (initialized by user context) */}
//                     <div className="xp-score">{totalXP} XP</div> 
//                     <div className="progress-bar">
//                         <div className="progress-fill" style={{ width: `${progress}%` }}></div>
//                     </div>
//                     <div className="badges">
//                         <div className="badge"><div className="badge-icon">🛡️</div><div>First Fix</div></div>
//                         <div className="badge"><div className="badge-icon">🚀</div><div>Bug Squasher</div></div>
//                         <div className="badge"><div className="badge-icon">⭐</div><div>Site Master</div></div>
//                     </div>
//                 </div>
//             </section>
//             <footer className="gamified-footer">
//                 <p>&copy; 2025 Site Vital. All rights reserved.</p>
//             </footer>
//         </>
//     );
// }

// export default Gamified;