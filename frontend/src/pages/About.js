import React from 'react';
import './StaticPages.css';

const About = () => {
  return (
    <div className="static-page">
      <div className="container">
        <div className="page-header">
          <h1>About E-Store</h1>
          <p>Learn more about our company and mission</p>
        </div>

        <div className="page-content">
          <div className="content-section">
            <h2>Our Story</h2>
            <p>
              Founded in 2023, E-Store has been dedicated to bringing you the highest quality products 
              at affordable prices. We believe shopping should be easy, enjoyable, and accessible to everyone.
            </p>
          </div>

          <div className="content-section">
            <h2>Our Mission</h2>
            <p>
              To provide exceptional products and outstanding customer service while building lasting 
              relationships with our community. We're committed to sustainability and ethical business practices.
            </p>
          </div>

          <div className="content-section">
            <h2>Why Choose Us?</h2>
            <ul>
              <li>✅ High-quality products carefully curated for you</li>
              <li>✅ Fast and reliable shipping worldwide</li>
              <li>✅ 30-day hassle-free returns</li>
              <li>✅ 24/7 customer support</li>
              <li>✅ Secure and easy checkout process</li>
            </ul>
          </div>

          <div className="content-section">
            <h2>Contact Information</h2>
            <div className="contact-info">
              <p><strong>Address:</strong> 123 Commerce Street, Business District, City 12345</p>
              <p><strong>Email:</strong> info@e-store.com</p>
              <p><strong>Phone:</strong> +1 (555) 123-4567</p>
              <p><strong>Hours:</strong> Monday - Friday: 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
