import React from 'react'
import './About.css'

function About() {
  return (
      <div className="about-container">
      <h1>About Us</h1>
      <p className="subtitle">
        Learn more about our MERN application and team.
      </p>

      <div className="about-box">
        {/* LEFT SIDE */}
        <div className="about-text">
          <h3>Who We Are</h3>
          <p>
            We are a team building a modern MERN stack application using
            MongoDB, Express, React, and Node.js. Our goal is to create
            fast, scalable, and user-friendly web apps.
          </p>

          <h3>Our Mission</h3>
          <p>
            To provide high-quality digital solutions and help users
            interact easily with technology.
          </p>

          <h3>Our Vision</h3>
          <p>
            To become a leading platform in web development with modern
            UI and powerful backend systems.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="about-stats">
          <div className="card">
            <h2>100+</h2>
            <p>Users</p>
          </div>

          <div className="card">
            <h2>10+</h2>
            <p>Projects</p>
          </div>

          <div className="card">
            <h2>5+</h2>
            <p>Team Members</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About