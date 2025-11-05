

// import React, { useState } from 'react';
// import '../logsign.css';
// import axios from 'axios';
// import { Link, useNavigate } from 'react-router-dom';

// function Login() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');

//     try {
//       const response = await axios.post("http://localhost:5000/login", { email, password });
      
//       const { token } = response.data;
//       localStorage.setItem('token', token);
//       // Navigate to the home page and force a full page reload to update the navbar
//       window.location.href = '/';

//     } catch (err) {
//       console.error("Login failed:", err.response ? err.response.data : err.message);
//       if (err.response && err.response.data && err.response.data.message) {
//         setError(err.response.data.message);
//       } else {
//         setError("An unknown error occurred. Please try again.");
//       }
//     }
//   };

//   return (
//     <>
//       <div className='logsign'>
//         <div className="loginncontainer">
//           <h1 className='loginn'>Welcome Back!</h1>
//           <h2 className='loginn'>Login to your account</h2>
//           <form className='loginnform' onSubmit={handleSubmit}>
//             <input
//               type="email"
//               className="email-input"
//               placeholder="Enter your Email Address"
//               onChange={(e) => setEmail(e.target.value)}
//               value={email}
//               required
//             /><br /><br />
            
//             <input
//               type="password"
//               className="password"
//               placeholder="Enter your password"
//               onChange={(e) => setPassword(e.target.value)}
//               value={password}
//               required
//             /><br /><br />
            
//             <button type="submit" style={{ color: '#ffffff' }} className='loginn-btn'>
//               Login
//             </button>
//             {error && <p className="error-message" style={{ color: 'red' }}>{error}</p>}
            
//             <p>Forgot password?</p>
//             <p>
//               Don't have an account? <Link to="/signup">Sign up</Link>
//             </p>
//           </form>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Login;

import React, { useState } from 'react';
import '../logsign.css';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await axios.post("http://localhost:5000/login", { email, password });
      
      const { token } = response.data;
      localStorage.setItem('token', token);
      
      // Navigate to dashboard after successful login
      navigate('/dashboard'); 

    } catch (err) {
      console.error("Login failed:", err.response ? err.response.data : err.message);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("An unknown error occurred. Please try again.");
      }
    }
  };

  return (
    <>
      <div className='logsign'>
        <div className="loginncontainer">
          <h1 className='loginn'>Welcome Back!</h1>
          <h2 className='loginn'>Login to your account</h2>
          <form className='loginnform' onSubmit={handleSubmit}>
            <input
              type="email"
              className="email-input"
              placeholder="Enter your Email Address"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              required
            /><br /><br />
            
            <input
              type="password"
              className="password"
              placeholder="Enter your password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
            /><br /><br />
            
            <button type="submit" style={{ color: '#ffffff' }} className='loginn-btn'>
              Login
            </button>
            {error && <p className="error-message" style={{ color: 'red' }}>{error}</p>}
            
            <p>Forgot password?</p>
            <p>
              Don't have an account? <Link to="/signup">Sign up</Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}

export default Login;