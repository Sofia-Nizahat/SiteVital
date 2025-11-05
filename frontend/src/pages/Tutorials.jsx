import React from 'react'
import { Link } from 'react-router-dom'
import '../App.css'


function Tutorials() {
  return (
   <>
  <header className="navbar">
    <Link to="/" className="logo">
        <img src="/SV_logo.png"  alt="icon" className='logo-icon'/>
        <span>Site Vital</span>
    </Link>
       <div className="nav-links">
           <Link to="/dashboard">Dashboard</Link>
       </div>
  </header>

  <div className="tutorials-container">
    <h1>Recommended Tutorials</h1>
    <p>Boost your web development skills with hand-picked video guides.</p>

    <div className="tutorial-grid">
      <div className="tutorial-card">
        <h2>Fixing SEO in React</h2>
        <p>Learn how to optimize your React app for search engines.</p>
        <a href="https://www.youtube.com/watch?v=rKgF0rf009c" target="_blank">Watch Tutorial</a>
      </div>

      <div className="tutorial-card">
        <h2>Adding Accessibility to Webpages</h2>
        <p>Improve UX using semantic HTML and ARIA labels.</p>
        <a href="https://www.youtube.com/watch?v=VyWRmepESoQ" target="_blank">Watch Tutorial</a>
      </div>

      <div className="tutorial-card">
        <h2>Express.js API Best Practices</h2>
        <p>Structure routes, return correct status codes, and handle errors.</p>
        <a href="https://www.youtube.com/watch?v=7nm1pYuKAhY" target="_blank">Watch Tutorial</a>
      </div>
    </div>
    
  </div>
  <footer className="tutorial-footer">
        <p>&copy; 2025 Site Vital. All rights reserved.</p>
      </footer>
   </>
  )
}

export default Tutorials