import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <>
      <div className="page">
        <h1>Welcome to MERN App 🚀</h1>
        <p>Build fast, modern and scalable web applications</p>
        {/* <img src="./assets/IMG_20260205_003600.png" alt="Hero" /> */}
      </div>
      <div className="home-container">
        {/* HERO SECTION */}
        <div className="hero">
          <h1>Welcome to MERN App 🚀</h1>
          <p>Build fast, modern and scalable web applications</p>

          <div className="hero-buttons">
            <Link to="/login" className="btn">Get Started</Link>
            <Link to="/about" className="btn-outline">Learn More</Link>
          </div>
        </div>

        {/* FEATURES */}
        <div className="features">
          <div className="card">
            <h3>⚡ Fast</h3>
            <p>Optimized performance using modern technologies.</p>
          </div>

          <div className="card">
            <h3>🔐 Secure</h3>
            <p>Authentication and data protection included.</p>
          </div>

          <div className="card">
            <h3>📱 Responsive</h3>
            <p>Works on mobile, tablet and desktop devices.</p>
          </div>
        </div>

        {/* CTA */}
        <div className="cta">
          <h2>Start your journey today</h2>
          <Link to="/signup" className="btn">Create Account</Link>
        </div>
      </div>
     
    </>
  );
}
export default Home;