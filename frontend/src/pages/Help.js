import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './StaticPages.css';

const Help = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedFaq, setExpandedFaq] = useState(null);

  const faqs = [
    {
      id: 1,
      question: "How do I place an order?",
      answer: "Browse our products, add items to your cart, and proceed to checkout. You'll need to create an account or log in to complete your purchase."
    },
    {
      id: 2,
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers."
    },
    {
      id: 3,
      question: "How long does shipping take?",
      answer: "Standard shipping takes 3-5 business days. Express shipping (1-2 business days) is available for an additional fee."
    },
    {
      id: 4,
      question: "Can I cancel my order?",
      answer: "Orders can be cancelled within 1 hour of placement if they haven't been processed yet. Contact customer service for assistance."
    },
    {
      id: 5,
      question: "How do I track my order?",
      answer: "Once your order ships, you'll receive an email with tracking information. You can also check your order status in your account."
    },
    {
      id: 6,
      question: "What is your return policy?",
      answer: "We offer 30-day returns on most items in original condition. Some restrictions apply to electronics and personal care items."
    }
  ];

  const toggleFaq = (faqId) => {
    setExpandedFaq(expandedFaq === faqId ? null : faqId);
  };

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="static-page">
      <div className="container">
        <div className="page-header">
          <h1>Help Center</h1>
          <p>Find answers to common questions and get the help you need</p>
        </div>

        <div className="help-search">
          <input
            type="text"
            placeholder="Search for help topics..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-control search-input"
          />
        </div>

        <div className="help-categories">
          <div className="help-category">
            <h3>🛒 Orders & Checkout</h3>
            <ul>
              <li><a href="#faq">How to place an order</a></li>
              <li><a href="#faq">Payment options</a></li>
              <li><a href="#faq">Order modifications</a></li>
            </ul>
          </div>

          <div className="help-category">
            <h3>🚚 Shipping & Delivery</h3>
            <ul>
              <li><Link to="/shipping">Shipping information</Link></li>
              <li><a href="#faq">Delivery times</a></li>
              <li><a href="#faq">Tracking your order</a></li>
            </ul>
          </div>

          <div className="help-category">
            <h3>↩️ Returns & Exchanges</h3>
            <ul>
              <li><Link to="/returns">Return policy</Link></li>
              <li><a href="#faq">How to return items</a></li>
              <li><a href="#faq">Refund process</a></li>
            </ul>
          </div>

          <div className="help-category">
            <h3>👤 Account & Profile</h3>
            <ul>
              <li><a href="#faq">Creating an account</a></li>
              <li><a href="#faq">Password reset</a></li>
              <li><a href="#faq">Update profile</a></li>
            </ul>
          </div>
        </div>

        <div className="faq-section" id="faq">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            {filteredFaqs.map((faq) => (
              <div key={faq.id} className="faq-item">
                <div 
                  className="faq-question"
                  onClick={() => toggleFaq(faq.id)}
                >
                  <h4>{faq.question}</h4>
                  <span className="faq-toggle">
                    {expandedFaq === faq.id ? '−' : '+'}
                  </span>
                </div>
                {expandedFaq === faq.id && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="help-contact">
          <h2>Still need help?</h2>
          <p>Can't find what you're looking for? Our customer service team is here to help!</p>
          <div className="contact-options">
            <Link to="/contact" className="btn btn-primary">Contact Support</Link>
            <a href="mailto:support@e-store.com" className="btn btn-outline">Email Us</a>
            <a href="tel:+15551234567" className="btn btn-outline">Call Us</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help;
