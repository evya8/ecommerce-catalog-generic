import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { formatPrice, getImageUrl, truncateText, getPlaceholderImage } from '../utils/helpers';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }

    const result = await addToCart(product.id, 1);
    if (result.success) {
      alert('Product added to cart!');
    } else {
      alert(result.error);
    }
  };

  const handleImageError = (e) => {
    // Prevent infinite error loops
    if (!imageError) {
      setImageError(true);
      setImageLoading(false);
      // Use our safe placeholder instead of trying another potentially broken URL
      e.target.src = getPlaceholderImage(300, 300, 'Image Unavailable');
    }
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star filled">★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star">☆</span>);
    }

    return stars;
  };

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`} className="product-link">
        <div className="product-image-container">
          <img
            src={getImageUrl(product.image)}
            alt={product.title || 'Product'}
            className={`product-image ${imageLoading ? 'loading' : ''}`}
            onError={handleImageError}
            onLoad={handleImageLoad}
            loading="lazy"
          />
          {imageLoading && (
            <div className="image-loading-placeholder">
              <div className="loading-spinner"></div>
            </div>
          )}
          {product.stock === 0 && (
            <div className="out-of-stock-overlay">
              <span>Out of Stock</span>
            </div>
          )}
        </div>
        
        <div className="product-info">
          <h3 className="product-title">{truncateText(product.title, 60)}</h3>
          
          <div className="product-category">
            {product.category?.name}
          </div>
          
          <div className="product-rating">
            <div className="stars">
              {renderStars(product.average_rating)}
            </div>
            <span className="rating-text">
              ({product.review_count} reviews)
            </span>
          </div>
          
          <div className="product-price">
            {formatPrice(product.price)}
          </div>
          
          <div className="product-stock">
            {product.stock > 0 ? (
              <span className="in-stock">{product.stock} in stock</span>
            ) : (
              <span className="out-of-stock">Out of stock</span>
            )}
          </div>
        </div>
      </Link>
      
      <div className="product-actions">
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className={`btn add-to-cart-btn ${product.stock === 0 ? 'disabled' : 'btn-primary'}`}
        >
          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
