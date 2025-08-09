import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice, getImageUrl, getPlaceholderImage } from '../utils/helpers';
import './Cart.css';

const Cart = () => {
  const { cart, loading, updateCartItem, removeFromCart, clearCart, getCartTotal, getCartItemCount } = useCart();
  const [updatingItems, setUpdatingItems] = useState({});
  const navigate = useNavigate();

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setUpdatingItems(prev => ({ ...prev, [itemId]: true }));
    
    const result = await updateCartItem(itemId, newQuantity);
    if (!result.success) {
      alert(result.error);
    }
    
    setUpdatingItems(prev => ({ ...prev, [itemId]: false }));
  };

  const handleRemoveItem = async (itemId) => {
    if (window.confirm('Are you sure you want to remove this item from your cart?')) {
      const result = await removeFromCart(itemId);
      if (!result.success) {
        alert(result.error);
      }
    }
  };

  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to clear your entire cart?')) {
      const result = await clearCart();
      if (!result.success) {
        alert(result.error);
      }
    }
  };

  const handleCheckout = () => {
    if (cart?.items?.length > 0) {
      navigate('/checkout');
    }
  };

  if (loading) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="loading">
            <p>Loading your cart...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Add some products to your cart to see them here.</p>
            <Link to="/products" className="btn btn-primary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <div className="cart-actions">
            <button 
              onClick={handleClearCart} 
              className="btn btn-outline clear-cart-btn"
            >
              Clear Cart
            </button>
          </div>
        </div>

        <div className="cart-layout">
          <div className="cart-items">
            {cart.items.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-image">
                  <img 
                    src={getImageUrl(item.product.image)} 
                    alt={item.product.title}
                    onError={(e) => {
                      e.target.src = getPlaceholderImage(100, 100, 'Product');
                    }}
                  />
                </div>

                <div className="item-details">
                  <Link to={`/products/${item.product.id}`} className="item-title">
                    {item.product.title}
                  </Link>
                  <div className="item-category">
                    {item.product.category?.name}
                  </div>
                  <div className="item-price">
                    {formatPrice(item.product.price)}
                  </div>
                  {item.product.stock < 10 && item.product.stock > 0 && (
                    <div className="low-stock-warning">
                      Only {item.product.stock} left in stock
                    </div>
                  )}
                </div>

                <div className="item-quantity">
                  <label>Quantity:</label>
                  <div className="quantity-controls">
                    <button
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1 || updatingItems[item.id]}
                      className="quantity-btn"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => {
                        const newQuantity = parseInt(e.target.value) || 1;
                        if (newQuantity !== item.quantity) {
                          handleQuantityChange(item.id, newQuantity);
                        }
                      }}
                      min="1"
                      max={item.product.stock}
                      disabled={updatingItems[item.id]}
                      className="quantity-input"
                    />
                    <button
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      disabled={item.quantity >= item.product.stock || updatingItems[item.id]}
                      className="quantity-btn"
                    >
                      +
                    </button>
                  </div>
                  {updatingItems[item.id] && (
                    <div className="updating-indicator">Updating...</div>
                  )}
                </div>

                <div className="item-subtotal">
                  <div className="subtotal-label">Subtotal:</div>
                  <div className="subtotal-amount">
                    {formatPrice(item.subtotal)}
                  </div>
                </div>

                <div className="item-actions">
                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    className="remove-btn"
                    title="Remove item"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-card">
              <h3>Order Summary</h3>
              
              <div className="summary-row">
                <span>Items ({getCartItemCount()}):</span>
                <span>{formatPrice(getCartTotal())}</span>
              </div>
              
              <div className="summary-row">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              
              <div className="summary-row total-row">
                <span>Total:</span>
                <span>{formatPrice(getCartTotal())}</span>
              </div>

              <button 
                onClick={handleCheckout}
                className="btn btn-primary checkout-btn"
              >
                Proceed to Checkout
              </button>

              <Link to="/products" className="continue-shopping">
                ← Continue Shopping
              </Link>
            </div>

            <div className="security-info">
              <div className="security-icon">🔒</div>
              <div>
                <h4>Secure Checkout</h4>
                <p>Your payment information is protected with 256-bit SSL encryption.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
