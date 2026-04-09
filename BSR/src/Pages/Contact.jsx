import React from 'react'
import './Contact.css'

function Contact() {
  return (
    <div className="contact-container">
      <h1>Contact Us</h1>
      <p className="subtitle">
        We'd love to hear from you! Fill out the form below.
      </p>

      <div className="contact-box">
        {/* LEFT SIDE */}
        <div className="contact-info">
          <h3>Our Details</h3>
          <p>📍 Bangalore, India</p>
          <p>📧 support@mernapp.com</p>
          <p>📞 +91 98765 43210</p>
        </div>

        {/* RIGHT SIDE FORM */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="text" placeholder="Subject" />
          <textarea placeholder="Your Message" rows="5"></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact