import React from 'react'
import '../App.css'
import { Link } from 'react-router-dom';
function FAQ() {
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

  <div className="faq-container">
    <h1>Frequently Asked Questions</h1>
    <div className="faq-grid">

      <div className="faq-card">
        <h2>🔍 What is Site Vital?</h2>
        <p>Site Vital helps beginner and junior developers improve their web development skills by analyzing GitHub repositories and offering guided tasks and tutorials.</p>
      </div>

      <div className="faq-card">
        <h2>🎯 What kind of feedback do I get?</h2>
        <p>You receive actionable suggestions on performance, accessibility, SEO, and backend code quality for your submitted projects.</p>
      </div>

      <div className="faq-card">
        <h2>🏆 How do points and badges work?</h2>
        <p>As you complete assigned coding tasks, bug fixes, and tutorials, you earn XP and badges to track your progress and unlock achievements.</p>
      </div>

      <div className="faq-card">
        <h2>🔗 Why connect my GitHub?</h2>
        <p>Connecting your GitHub account allows Site Vital to scan your actual code and give personalized feedback based on your real projects.</p>
      </div>

      <div className="faq-card">
        <h2>👩‍💻 Who is this platform for?</h2>
        <p>Site Vital is designed for students, hobby coders, and junior developers looking for hands-on, gamified learning and improvement paths.</p>
      </div>

      <div className="faq-card">
        <h2>🎓 How do tutorials help?</h2>
        <p>The platform links YouTube tutorials tailored to the areas you struggle with, helping you bridge theory and practice effectively.</p>
      </div>

    </div>
     <footer className="tutorial-footer">
        <p>&copy; 2025 Site Vital. All rights reserved.</p>
      </footer>
  </div>
    </>
  )
}

export default FAQ;