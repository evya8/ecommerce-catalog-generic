import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderAPI } from '../services/api';
import { formatPrice, getImageUrl, getPlaceholderImage } from '../utils/helpers';
import './Checkout.css';

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [shippingInfo, setShippingInfo] = useState({
    shipping_address: user?.profile?.address || '',
    shipping_city: user?.profile?.city || '',
    shipping_state: user?.profile?.state || '',
    shipping_country: user?.profile?.country || '',
    shipping_postal_code: user?.profile?.postal_code || ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    // Redirect if cart is empty
    if (!cart || !cart.items || cart.items.length === 0) {
      navigate('/cart');
    }
  }, [cart, navigate]);

  const handleInputChange = (e) => {
    setShippingInfo({
      ...shippingInfo,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    const requiredFields = [
      'shipping_address',
      'shipping_city',
      'shipping_state',
      'shipping_country',
      'shipping_postal_code'
    ];

    for (const field of requiredFields) {
      if (!shippingInfo[field].trim()) {
        setError(`Please fill in all shipping information fields`);
        return false;
      }
    }

    return true;
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      await orderAPI.create(shippingInfo);
      
      // Clear cart after successful order
      await clearCart();
      
      setOrderSuccess(true);
      
      // Redirect to orders page after a delay
      setTimeout(() => {
        navigate('/orders');
      }, 3000);
      
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  const calculateTax = (subtotal) => {
    return subtotal * 0.08; // 8% tax rate
  };

  const calculateShipping = () => {
    return 0; // Free shipping
  };

  const calculateTotal = () => {
    const subtotal = cart?.total_amount || 0;
    const tax = calculateTax(subtotal);
    const shipping = calculateShipping();
    return subtotal + tax + shipping;
  };

  if (orderSuccess) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="order-success">
            <div className="success-icon">✅</div>
            <h2>Order Placed Successfully!</h2>
            <p>Thank you for your purchase. You will receive an order confirmation email shortly.</p>
            <p>Redirecting to your orders...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <div className="checkout-header">
          <h1>Checkout</h1>
          <p>Review your order and complete your purchase</p>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="checkout-layout">
          <div className="checkout-form">
            <form onSubmit={handlePlaceOrder}>
              <div className="form-section">
                <h3>Shipping Information</h3>
                
                <div className="form-group">
                  <label htmlFor="shipping_address">Address *</label>
                  <textarea
                    id="shipping_address"
                    name="shipping_address"
                    value={shippingInfo.shipping_address}
                    onChange={handleInputChange}
                    className="form-control"
                    rows="3"
                    placeholder="Enter your full address"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="shipping_city">City *</label>
                    <input
                      type="text"
                      id="shipping_city"
                      name="shipping_city"
                      value={shippingInfo.shipping_city}
                      onChange={handleInputChange}
                      className="form-control"
                      placeholder="City"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="shipping_state">State/Province *</label>
                    <input
                      type="text"
                      id="shipping_state"
                      name="shipping_state"
                      value={shippingInfo.shipping_state}
                      onChange={handleInputChange}
                      className="form-control"
                      placeholder="State/Province"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="shipping_country">Country *</label>
                    <input
                      type="text"
                      id="shipping_country"
                      name="shipping_country"
                      value={shippingInfo.shipping_country}
                      onChange={handleInputChange}
                      className="form-control"
                      placeholder="Country"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="shipping_postal_code">Postal Code *</label>
                    <input
                      type="text"
                      id="shipping_postal_code"
                      name="shipping_postal_code"
                      value={shippingInfo.shipping_postal_code}
                      onChange={handleInputChange}
                      className="form-control"
                      placeholder="Postal Code"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h3>Payment Information</h3>
                <div className="payment-info">
                  <p>💳 Payment will be processed securely</p>
                  <p>📱 This is a demo - no actual payment will be charged</p>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary place-order-btn"
              >
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>
            </form>
          </div>

          <div className="order-summary">
            <div className="summary-card">
              <h3>Order Summary</h3>
              
              <div className="cart-items">
                {cart.items.map((item) => (
                  <div key={item.id} className="checkout-item">
                    <div className="item-image">
                      <img 
                        src={getImageUrl(item.product.image)} 
                        alt={item.product.title}
                        onError={(e) => {
                          e.target.src = '/placeholder-image.jpg';
                        }}
                      />
                    </div>
                    <div className="item-details">
                      <div className="item-title">{item.product.title}</div>
                      <div className="item-quantity">Qty: {item.quantity}</div>
                      <div className="item-price">{formatPrice(item.product.price)}</div>
                    </div>
                    <div className="item-subtotal">
                      {formatPrice(item.subtotal)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="summary-breakdown">
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>{formatPrice(cart.total_amount)}</span>
                </div>
                <div className="summary-row">
                  <span>Tax:</span>
                  <span>{formatPrice(calculateTax(cart.total_amount))}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping:</span>
                  <span>Free</span>
                </div>
                <div className="summary-row total-row">
                  <span>Total:</span>
                  <span>{formatPrice(calculateTotal())}</span>
                </div>
              </div>

              <div className="security-info">
                <div className="security-icon">🔒</div>
                <div>
                  <h4>Secure Checkout</h4>
                  <p>Your information is protected with 256-bit SSL encryption.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
