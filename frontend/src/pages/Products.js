import React, { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { productAPI, categoryAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import { debounce } from '../utils/helpers';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    price_min: '',
    price_max: '',
    ordering: '-created_at'
  });
  const [pagination, setPagination] = useState({
    count: 0,
    next: null,
    previous: null,
    current_page: 1,
    total_pages: 1
  });

  const location = useLocation();
  const navigate = useNavigate();

  // Debounced search function
  const debouncedSearch = useCallback((searchTerm) => {
    const debounced = debounce((term) => {
      setFilters(prev => ({ ...prev, search: term }));
    }, 500);
    debounced(searchTerm);
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await categoryAPI.getAll();
      console.log('Raw API response:', response);
      
      // Handle different response structures
      let categoriesData = [];
      if (response && response.data) {
        if (Array.isArray(response.data)) {
          categoriesData = response.data;
        } else if (Array.isArray(response.data.results)) {
          categoriesData = response.data.results;
        } else if (typeof response.data === 'object' && response.data.categories) {
          categoriesData = Array.isArray(response.data.categories) ? response.data.categories : [];
        }
      } else if (Array.isArray(response)) {
        categoriesData = response;
      }
      
      setCategories(categoriesData);
      console.log('Categories loaded:', categoriesData);
    } catch (err) {
      console.error('Error fetching categories:', err);
      setCategories([]); // Set empty array on error
    }
  };

  const fetchProducts = useCallback(async (page = 1) => {
    try {
      setLoading(true);
      setError('');
      
      const params = {
        page,
        ...filters
      };
      
      // Remove empty filters
      Object.keys(params).forEach(key => {
        if (params[key] === '') {
          delete params[key];
        }
      });

      const response = await productAPI.getAll(params);
      setProducts(response.data.results || []);
      
      // Update pagination info
      setPagination({
        count: response.data.count || 0,
        next: response.data.next,
        previous: response.data.previous,
        current_page: page,
        total_pages: Math.ceil((response.data.count || 0) / 12)
      });

    } catch (err) {
      setError('Failed to fetch products');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    // Parse URL parameters
    const searchParams = new URLSearchParams(location.search);
    const initialFilters = {
      search: searchParams.get('search') || '',
      category: searchParams.get('category') || '',
      price_min: searchParams.get('price_min') || '',
      price_max: searchParams.get('price_max') || '',
      ordering: searchParams.get('ordering') || '-created_at'
    };
    setFilters(initialFilters);
    
    fetchCategories();
  }, [location.search]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Debug logging for categories state
  useEffect(() => {
    console.log('Categories state updated:', categories, 'Type:', typeof categories, 'Is Array:', Array.isArray(categories));
  }, [categories]);

  const updateURLParams = (newFilters) => {
    const searchParams = new URLSearchParams();
    
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value) {
        searchParams.set(key, value);
      }
    });

    const newURL = `${location.pathname}?${searchParams.toString()}`;
    navigate(newURL, { replace: true });
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    updateURLParams(newFilters);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    debouncedSearch(value);
  };

  const handlePageChange = (page) => {
    fetchProducts(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearFilters = () => {
    const clearedFilters = {
      search: '',
      category: '',
      price_min: '',
      price_max: '',
      ordering: '-created_at'
    };
    setFilters(clearedFilters);
    navigate(location.pathname, { replace: true });
  };

  // Safe categories rendering function
  const renderCategoryOptions = () => {
    try {
      const safeCategories = Array.isArray(categories) ? categories : [];
      return safeCategories
        .filter(cat => cat && typeof cat === 'object' && cat.id && cat.name)
        .map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ));
    } catch (error) {
      console.error('Error rendering category options:', error);
      return [];
    }
  };

  const renderPagination = () => {
    if (pagination.total_pages <= 1) return null;

    const pages = [];
    const { current_page, total_pages } = pagination;

    // Previous button
    if (current_page > 1) {
      pages.push(
        <button
          key="prev"
          onClick={() => handlePageChange(current_page - 1)}
          className="pagination-btn"
        >
          ← Previous
        </button>
      );
    }

    // Page numbers
    for (let i = Math.max(1, current_page - 2); i <= Math.min(total_pages, current_page + 2); i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`pagination-btn ${i === current_page ? 'active' : ''}`}
        >
          {i}
        </button>
      );
    }

    // Next button
    if (current_page < total_pages) {
      pages.push(
        <button
          key="next"
          onClick={() => handlePageChange(current_page + 1)}
          className="pagination-btn"
        >
          Next →
        </button>
      );
    }

    return <div className="pagination">{pages}</div>;
  };

  return (
    <div className="products-page">
      <div className="container">
        <div className="page-header">
          <h1>Products</h1>
          <p>Discover our amazing collection of products</p>
        </div>

        <div className="products-layout">
          {/* Filters Sidebar */}
          <aside className="filters-sidebar">
            <div className="filters-header">
              <h3>Filters</h3>
              <button onClick={clearFilters} className="clear-filters-btn">
                Clear All
              </button>
            </div>

            {/* Search Filter */}
            <div className="filter-group">
              <label>Search</label>
              <input
                type="text"
                placeholder="Search products..."
                defaultValue={filters.search}
                onChange={handleSearchChange}
                className="form-control"
              />
            </div>

            {/* Category Filter */}
            <div className="filter-group">
              <label>Category</label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="form-control"
              >
                <option value="">All Categories</option>
                {renderCategoryOptions()}
              </select>
            </div>

            {/* Price Range Filter */}
            <div className="filter-group">
              <label>Price Range</label>
              <div className="price-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.price_min}
                  onChange={(e) => handleFilterChange('price_min', e.target.value)}
                  className="form-control"
                />
                <span>to</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.price_max}
                  onChange={(e) => handleFilterChange('price_max', e.target.value)}
                  className="form-control"
                />
              </div>
            </div>

            {/* Sort Filter */}
            <div className="filter-group">
              <label>Sort By</label>
              <select
                value={filters.ordering}
                onChange={(e) => handleFilterChange('ordering', e.target.value)}
                className="form-control"
              >
                <option value="-created_at">Newest First</option>
                <option value="created_at">Oldest First</option>
                <option value="price">Price: Low to High</option>
                <option value="-price">Price: High to Low</option>
                <option value="title">Name: A to Z</option>
                <option value="-title">Name: Z to A</option>
              </select>
            </div>
          </aside>

          {/* Products Content */}
          <main className="products-content">
            {loading ? (
              <div className="loading">
                <p>Loading products...</p>
              </div>
            ) : error ? (
              <div className="error">
                <p>{error}</p>
              </div>
            ) : products.length === 0 ? (
              <div className="no-products">
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms.</p>
              </div>
            ) : (
              <>
                <div className="products-header">
                  <p className="results-count">
                    Showing {products.length} of {pagination.count} products
                  </p>
                </div>

                <div className="products-grid">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {renderPagination()}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Products;
