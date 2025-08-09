import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI } from '../services/api';
import { formatPrice, formatDate, getImageUrl, getPlaceholderImage } from '../utils/helpers';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  // Debug logging for orders state
  useEffect(() => {
    console.log('Orders state updated:', orders, 'Type:', typeof orders, 'Is Array:', Array.isArray(orders));
  }, [orders]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await orderAPI.getAll();
      console.log('Raw orders API response:', response);
      
      // Handle different response structures
      let ordersData = [];
      if (response && response.data) {
        if (Array.isArray(response.data)) {
          ordersData = response.data;
        } else if (Array.isArray(response.data.results)) {
          ordersData = response.data.results;
        } else if (typeof response.data === 'object' && response.data.orders) {
          ordersData = Array.isArray(response.data.orders) ? response.data.orders : [];
        }
      } else if (Array.isArray(response)) {
        ordersData = response;
      }
      
      setOrders(ordersData);
      console.log('Orders loaded:', ordersData);
    } catch (err) {
      setError('Failed to fetch orders');
      console.error('Error fetching orders:', err);
      setOrders([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        await orderAPI.cancel(orderId);
        fetchOrders(); // Refresh orders
        alert('Order cancelled successfully');
      } catch (err) {
        alert('Failed to cancel order');
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return '#ffc107';
      case 'confirmed':
        return '#17a2b8';
      case 'shipped':
        return '#007bff';
      case 'delivered':
        return '#28a745';
      case 'cancelled':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return '⏳';
      case 'confirmed':
        return '✅';
      case 'shipped':
        return '🚚';
      case 'delivered':
        return '📦';
      case 'cancelled':
        return '❌';
      default:
        return '📋';
    }
  };

  const toggleOrderExpansion = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  // Safe orders rendering function
  const renderOrders = () => {
    try {
      const safeOrders = Array.isArray(orders) ? orders : [];
      return safeOrders
        .filter(order => order && typeof order === 'object' && order.id)
        .map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header" onClick={() => toggleOrderExpansion(order.id)}>
              <div className="order-info">
                <div className="order-number">
                  Order #{String(order.id).slice(0, 8)}
                </div>
                <div className="order-date">
                  Placed on {formatDate(order.created_at)}
                </div>
              </div>

              <div className="order-summary">
                <div className="order-total">
                  {formatPrice(order.total_amount)}
                </div>
                <div 
                  className="order-status"
                  style={{ 
                    backgroundColor: getStatusColor(order.status),
                    color: 'white'
                  }}
                >
                  {getStatusIcon(order.status)} {String(order.status).toUpperCase()}
                </div>
              </div>

              <div className="expand-icon">
                {expandedOrder === order.id ? '▼' : '▶'}
              </div>
            </div>

            {expandedOrder === order.id && (
              <div className="order-details">
                <div className="order-items">
                  <h4>Items Ordered</h4>
                  <div className="items-list">
                    {Array.isArray(order.items) && order.items.map((item) => (
                      <div key={item.id} className="order-item">
                        <div className="item-image">
                          <img 
                            src={getImageUrl(item.product?.image)} 
                            alt={item.product?.title || 'Product'}
                            onError={(e) => {
                              e.target.src = getPlaceholderImage(150, 150, 'Product Image');
                            }}
                          />
                        </div>
                        <div className="item-details">
                          <Link 
                            to={`/products/${item.product?.id}`} 
                            className="item-title"
                          >
                            {item.product?.title || 'Product'}
                          </Link>
                          <div className="item-category">
                            {item.product?.category?.name}
                          </div>
                          <div className="item-price">
                            {formatPrice(item.price)} x {item.quantity}
                          </div>
                        </div>
                        <div className="item-subtotal">
                          {formatPrice(item.subtotal)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="order-shipping">
                  <h4>Shipping Address</h4>
                  <div className="shipping-info">
                    <p>{order.shipping_address}</p>
                    <p>
                      {order.shipping_city}, {order.shipping_state} {order.shipping_postal_code}
                    </p>
                    <p>{order.shipping_country}</p>
                  </div>
                </div>

                <div className="order-actions">
                  {(order.status === 'pending' || order.status === 'confirmed') && (
                    <button
                      onClick={() => handleCancelOrder(order.id)}
                      className="btn btn-danger cancel-btn"
                    >
                      Cancel Order
                    </button>
                  )}
                  
                  {order.status === 'delivered' && (
                    <Link 
                      to={`/products?category=${order.items?.[0]?.product?.category?.id || ''}`}
                      className="btn btn-outline"
                    >
                      Buy Again
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        ));
    } catch (error) {
      console.error('Error rendering orders:', error);
      return <div className="error">Error displaying orders. Please refresh the page.</div>;
    }
  };

  if (loading) {
    return (
      <div className="orders-page">
        <div className="container">
          <div className="loading">
            <p>Loading your orders...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-page">
        <div className="container">
          <div className="error">
            <p>{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!Array.isArray(orders) || orders.length === 0) {
    return (
      <div className="orders-page">
        <div className="container">
          <div className="page-header">
            <h1>My Orders</h1>
            <p>Track and manage your orders</p>
          </div>
          <div className="no-orders">
            <div className="no-orders-icon">📦</div>
            <h2>No orders yet</h2>
            <p>When you place your first order, it will appear here.</p>
            <Link to="/products" className="btn btn-primary">
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="container">
        <div className="page-header">
          <h1>My Orders</h1>
          <p>Track and manage your orders</p>
        </div>

        <div className="orders-list">
          {renderOrders()}
        </div>

        <div className="orders-footer">
          <p>
            Need help with an order?{' '}
            <a href="/contact" className="contact-link">
              Contact our support team
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Orders;
