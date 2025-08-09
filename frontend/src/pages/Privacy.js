import React from 'react';
import './StaticPages.css';

const Privacy = () => {
  return (
    <div className="static-page">
      <div className="container">
        <div className="page-header">
          <h1>Privacy Policy</h1>
          <p>How we collect, use, and protect your information</p>
          <small>Last updated: January 2025</small>
        </div>

        <div className="page-content">
          <div className="content-section">
            <h2>Our Commitment to Privacy</h2>
            <p>
              At E-Store, we take your privacy seriously. This Privacy Policy explains how we collect, 
              use, disclose, and safeguard your information when you visit our website or make a purchase.
            </p>
          </div>

          <div className="content-section">
            <h2>Information We Collect</h2>
            
            <h3>Personal Information</h3>
            <ul>
              <li>👤 Name and contact information</li>
              <li>📧 Email address</li>
              <li>📱 Phone number</li>
              <li>🏠 Billing and shipping addresses</li>
              <li>💳 Payment information (securely processed)</li>
            </ul>

            <h3>Automatically Collected Information</h3>
            <ul>
              <li>🌐 Browser type and version</li>
              <li>💻 Device information</li>
              <li>📍 IP address and location data</li>
              <li>🔍 Website usage data and preferences</li>
              <li>🍪 Cookies and tracking technologies</li>
            </ul>
          </div>

          <div className="content-section">
            <h2>How We Use Your Information</h2>
            <div className="usage-categories">
              <div className="usage-item">
                <h4>🛒 Order Processing</h4>
                <p>To process your orders, handle payments, and arrange shipping</p>
              </div>
              <div className="usage-item">
                <h4>📞 Customer Service</h4>
                <p>To respond to your inquiries and provide customer support</p>
              </div>
              <div className="usage-item">
                <h4>📈 Improve Our Service</h4>
                <p>To analyze usage patterns and enhance user experience</p>
              </div>
              <div className="usage-item">
                <h4>📧 Communications</h4>
                <p>To send order updates, promotional offers, and important notices</p>
              </div>
            </div>
          </div>

          <div className="content-section">
            <h2>Information Sharing</h2>
            <p><strong>We never sell your personal information.</strong> We may share information only in these situations:</p>
            <ul>
              <li>🚚 With shipping partners to deliver your orders</li>
              <li>💳 With payment processors to handle transactions</li>
              <li>⚖️ When required by law or legal process</li>
              <li>🛡️ To protect our rights or investigate fraud</li>
              <li>🤝 With service providers who help operate our business</li>
            </ul>
          </div>

          <div className="content-section">
            <h2>Data Security</h2>
            <div className="security-measures">
              <h3>🔐 We Protect Your Data With:</h3>
              <ul>
                <li>SSL encryption for all data transmission</li>
                <li>Secure servers with regular security updates</li>
                <li>Limited access to personal information</li>
                <li>Regular security audits and monitoring</li>
                <li>PCI DSS compliance for payment processing</li>
              </ul>
            </div>
          </div>

          <div className="content-section">
            <h2>Cookies and Tracking</h2>
            <p>We use cookies to enhance your shopping experience:</p>
            <div className="cookie-types">
              <div className="cookie-item">
                <h4>🍪 Essential Cookies</h4>
                <p>Required for website functionality and security</p>
              </div>
              <div className="cookie-item">
                <h4>📊 Analytics Cookies</h4>
                <p>Help us understand how visitors use our site</p>
              </div>
              <div className="cookie-item">
                <h4>🛒 Functional Cookies</h4>
                <p>Remember your preferences and shopping cart</p>
              </div>
              <div className="cookie-item">
                <h4>📢 Marketing Cookies</h4>
                <p>Deliver relevant ads and promotions (with your consent)</p>
              </div>
            </div>
          </div>

          <div className="content-section">
            <h2>Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>👁️ Access your personal information</li>
              <li>✏️ Correct inaccurate information</li>
              <li>🗑️ Request deletion of your data</li>
              <li>📥 Export your data</li>
              <li>🛑 Opt out of marketing communications</li>
              <li>🚫 Withdraw consent for data processing</li>
            </ul>
          </div>

          <div className="content-section">
            <h2>Data Retention</h2>
            <p>
              We retain your information only as long as necessary for the purposes outlined in this policy 
              or as required by law. Account information is kept while your account is active and for a 
              reasonable period thereafter for customer service purposes.
            </p>
          </div>

          <div className="content-section">
            <h2>Third-Party Links</h2>
            <p>
              Our website may contain links to third-party sites. We are not responsible for the privacy 
              practices of these external sites. We encourage you to read their privacy policies before 
              providing any personal information.
            </p>
          </div>

          <div className="content-section">
            <h2>Children's Privacy</h2>
            <p>
              Our services are not intended for children under 13. We do not knowingly collect personal 
              information from children under 13. If you believe we have collected information from a 
              child under 13, please contact us immediately.
            </p>
          </div>

          <div className="content-section">
            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any significant 
              changes by posting the new policy on this page and updating the "Last updated" date.
            </p>
          </div>

          <div className="contact-section">
            <h2>Contact Us About Privacy</h2>
            <p>If you have any questions about this Privacy Policy or our data practices:</p>
            <div className="privacy-contact">
              <p><strong>Email:</strong> privacy@e-store.com</p>
              <p><strong>Mail:</strong> Privacy Officer, E-Store, 123 Commerce Street, City, State 12345</p>
              <p><strong>Phone:</strong> +1 (555) 123-4567</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
