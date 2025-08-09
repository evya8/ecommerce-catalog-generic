import React from 'react';
import { Link } from 'react-router-dom';
import './StaticPages.css';

const Returns = () => {
  return (
    <div className="static-page">
      <div className="container">
        <div className="page-header">
          <h1>Returns & Exchanges</h1>
          <p>Easy returns and exchanges within 30 days</p>
        </div>

        <div className="page-content">
          <div className="return-policy">
            <div className="policy-highlight">
              <h2>🔄 30-Day Return Policy</h2>
              <p>We want you to love your purchase! If you're not completely satisfied, you can return most items within 30 days of delivery for a full refund.</p>
            </div>

            <div className="content-section">
              <h2>What Can Be Returned?</h2>
              <div className="return-categories">
                <div className="return-yes">
                  <h3>✅ Returnable Items</h3>
                  <ul>
                    <li>Clothing and accessories (unworn, with tags)</li>
                    <li>Books and media (unopened)</li>
                    <li>Home goods (unused condition)</li>
                    <li>Electronics (original packaging required)</li>
                    <li>Toys and games (unopened)</li>
                  </ul>
                </div>

                <div className="return-no">
                  <h3>❌ Non-Returnable Items</h3>
                  <ul>
                    <li>Personal care items (opened)</li>
                    <li>Food and beverages</li>
                    <li>Custom or personalized items</li>
                    <li>Gift cards</li>
                    <li>Items damaged by misuse</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="content-section">
              <h2>How to Return Items</h2>
              <div className="return-steps">
                <div className="step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h4>Start Your Return</h4>
                    <p>Log into your account and go to "My Orders" to initiate a return request.</p>
                  </div>
                </div>

                <div className="step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h4>Print Return Label</h4>
                    <p>Print the prepaid return shipping label we'll email you.</p>
                  </div>
                </div>

                <div className="step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h4>Package & Ship</h4>
                    <p>Pack items in original packaging and attach the return label.</p>
                  </div>
                </div>

                <div className="step">
                  <div className="step-number">4</div>
                  <div className="step-content">
                    <h4>Get Your Refund</h4>
                    <p>Receive your refund within 5-7 business days after we process your return.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="content-section">
              <h2>Exchange Policy</h2>
              <p>Need a different size or color? We offer free exchanges within 30 days!</p>
              <ul>
                <li>🔄 Free size and color exchanges</li>
                <li>📦 We'll send your new item as soon as we receive the original</li>
                <li>⚡ Expedited processing for exchanges</li>
                <li>💰 Price difference adjustments handled automatically</li>
              </ul>
            </div>

            <div className="content-section">
              <h2>Return Shipping</h2>
              <div className="shipping-info">
                <div className="shipping-option">
                  <h4>🆓 Free Returns</h4>
                  <p>We provide prepaid return labels for most returns within the US.</p>
                </div>
                <div className="shipping-option">
                  <h4>🌍 International Returns</h4>
                  <p>International customers are responsible for return shipping costs.</p>
                </div>
              </div>
            </div>

            <div className="content-section">
              <h2>Refund Information</h2>
              <ul>
                <li>💳 Refunds processed to original payment method</li>
                <li>⏱️ 5-7 business days for refund to appear</li>
                <li>📧 Email confirmation when refund is processed</li>
                <li>🏪 Store credit available for faster processing</li>
              </ul>
            </div>

            <div className="help-section">
              <h2>Need Help with Your Return?</h2>
              <p>Our customer service team is here to make returns easy!</p>
              <div className="contact-options">
                <Link to="/contact" className="btn btn-primary">Contact Support</Link>
                <Link to="/orders" className="btn btn-outline">View My Orders</Link>
                <a href="mailto:returns@e-store.com" className="btn btn-outline">Email Returns Team</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Returns;
