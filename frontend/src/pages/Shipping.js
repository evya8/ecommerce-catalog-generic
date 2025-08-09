import React from 'react';
import './StaticPages.css';

const Shipping = () => {
  return (
    <div className="static-page">
      <div className="container">
        <div className="page-header">
          <h1>Shipping Information</h1>
          <p>Fast, reliable shipping to your door</p>
        </div>

        <div className="page-content">
          <div className="shipping-highlight">
            <h2>🚚 Free Shipping on Orders Over $50!</h2>
            <p>Enjoy free standard shipping on all orders over $50 within the United States.</p>
          </div>

          <div className="content-section">
            <h2>Shipping Options</h2>
            <div className="shipping-options">
              <div className="shipping-option">
                <div className="option-header">
                  <h3>📦 Standard Shipping</h3>
                  <span className="price">$5.99 (Free over $50)</span>
                </div>
                <ul>
                  <li>⏱️ 3-5 business days</li>
                  <li>📋 Tracking included</li>
                  <li>🏠 Delivered to your door</li>
                  <li>🇺🇸 Available nationwide</li>
                </ul>
              </div>

              <div className="shipping-option">
                <div className="option-header">
                  <h3>⚡ Express Shipping</h3>
                  <span className="price">$12.99</span>
                </div>
                <ul>
                  <li>⏱️ 1-2 business days</li>
                  <li>📋 Priority tracking</li>
                  <li>🏠 Signature required</li>
                  <li>🇺🇸 Most US locations</li>
                </ul>
              </div>

              <div className="shipping-option">
                <div className="option-header">
                  <h3>🚁 Overnight Shipping</h3>
                  <span className="price">$24.99</span>
                </div>
                <ul>
                  <li>⏱️ Next business day</li>
                  <li>📋 Real-time tracking</li>
                  <li>🏠 Signature required</li>
                  <li>🏙️ Major cities only</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="content-section">
            <h2>International Shipping</h2>
            <div className="international-info">
              <div className="int-option">
                <h3>🌍 International Standard</h3>
                <p><strong>$19.99</strong> • 7-14 business days</p>
                <p>Available to most countries worldwide</p>
              </div>
              <div className="int-option">
                <h3>✈️ International Express</h3>
                <p><strong>$39.99</strong> • 3-7 business days</p>
                <p>Priority delivery to major international destinations</p>
              </div>
            </div>
            <p className="note">
              <strong>Note:</strong> International customers are responsible for any customs fees, duties, or taxes imposed by their country.
            </p>
          </div>

          <div className="content-section">
            <h2>Processing Time</h2>
            <div className="processing-info">
              <h3>📋 Order Processing</h3>
              <ul>
                <li>🕐 Orders placed before 2 PM EST ship same day</li>
                <li>🕕 Orders placed after 2 PM EST ship next business day</li>
                <li>📅 No processing on weekends or holidays</li>
                <li>🔍 Quality check performed on every order</li>
              </ul>
            </div>
          </div>

          <div className="content-section">
            <h2>Delivery Information</h2>
            <div className="delivery-details">
              <div className="delivery-item">
                <h4>📍 Delivery Address</h4>
                <p>We deliver to residential and business addresses. PO Boxes accepted for standard shipping only.</p>
              </div>
              <div className="delivery-item">
                <h4>📦 Package Security</h4>
                <p>Packages are left at your door unless signature is required. We're not responsible for stolen packages.</p>
              </div>
              <div className="delivery-item">
                <h4>🏠 Delivery Attempts</h4>
                <p>Carriers make up to 3 delivery attempts. After that, packages are returned to sender.</p>
              </div>
            </div>
          </div>

          <div className="content-section">
            <h2>Order Tracking</h2>
            <div className="tracking-info">
              <h3>📱 Track Your Package</h3>
              <ul>
                <li>📧 Tracking email sent when your order ships</li>
                <li>🔗 Click tracking link or enter number on carrier website</li>
                <li>👤 Check order status in your account</li>
                <li>📞 Contact us if you have tracking issues</li>
              </ul>
            </div>
          </div>

          <div className="content-section">
            <h2>Shipping Restrictions</h2>
            <div className="restrictions">
              <h3>❌ We Cannot Ship To:</h3>
              <ul>
                <li>APO/FPO addresses</li>
                <li>US territories (Puerto Rico, Guam, etc.)</li>
                <li>Countries under trade sanctions</li>
                <li>Remote or restricted areas</li>
              </ul>
            </div>
          </div>

          <div className="content-section">
            <h2>Holiday Shipping</h2>
            <div className="holiday-info">
              <p>
                🎄 During peak holiday seasons, processing and delivery times may be extended. 
                We recommend ordering early to ensure delivery by your desired date.
              </p>
              <p>
                📅 Check our homepage for current holiday shipping deadlines and any service updates.
              </p>
            </div>
          </div>

          <div className="help-section">
            <h2>Shipping Questions?</h2>
            <p>Need help with shipping options or have questions about your delivery?</p>
            <div className="contact-options">
              <a href="mailto:shipping@e-store.com" className="btn btn-primary">Email Shipping Team</a>
              <a href="tel:+15551234567" className="btn btn-outline">Call Support</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shipping;
