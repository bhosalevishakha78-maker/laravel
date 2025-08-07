// MobileSection.jsx (updated)
import React, { useState, useEffect } from 'react';
import './MobileSection.css';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

const MobileSection = () => {
  const [brandFilter, setBrandFilter] = useState('');
  const [priceFilter, setPriceFilter] = useState('');
  const [mobileProducts, setMobileProducts] = useState([]);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    // Load products from localStorage
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      const allProducts = JSON.parse(savedProducts);
      // Filter products with category 'Mobiles'
      const mobiles = allProducts.filter(product => product.category === 'Mobiles');
      setMobileProducts(mobiles);
    }
  }, []);

  const filteredProducts = mobileProducts.filter(product => {
    return (
      (brandFilter === '' || product.brand === brandFilter) &&
      (priceFilter === '' || (
        (priceFilter === 'under-50000' && product.price < 50000) ||
        (priceFilter === '50000-100000' && product.price >= 50000 && product.price <= 100000) ||
        (priceFilter === '100000-plus' && product.price > 100000)
      ))
    );
  });

  const handleAddToCart = (product) => {
    const user = localStorage.getItem('user');
    if (!user) {
      if (window.confirm('You need to login first. Would you like to login now?')) {
        navigate('/');
      }
      return;
    }
    addToCart(product);
  };

  // Get unique brands for filter
  const uniqueBrands = [...new Set(mobileProducts.map(product => product.brand))];

  return (
    <div className="mobile-section">
      <div className="mobile-header">
        <h1>Premium Mobiles</h1>
        <p>Experience the latest in smartphone technology</p>
      </div>

      <div className="mobile-container">
        <div className="mobile-filters">
          <div className="filter-group">
            <h3>Brand</h3>
            <ul>
              <li 
                className={brandFilter === '' ? 'active' : ''} 
                onClick={() => setBrandFilter('')}
              >
                All Brands
              </li>
              {uniqueBrands.map(brand => (
                <li 
                  key={brand}
                  className={brandFilter === brand ? 'active' : ''}
                  onClick={() => setBrandFilter(brand)}
                >
                  {brand}
                </li>
              ))}
            </ul>
          </div>

          <div className="filter-group">
            <h3>Price Range</h3>
            <ul>
              <li 
                className={priceFilter === '' ? 'active' : ''} 
                onClick={() => setPriceFilter('')}
              >
                All Prices
              </li>
              <li 
                className={priceFilter === 'under-50000' ? 'active' : ''} 
                onClick={() => setPriceFilter('under-50000')}
              >
                Under ₹50K
              </li>
              <li 
                className={priceFilter === '50000-100000' ? 'active' : ''} 
                onClick={() => setPriceFilter('50000-100000')}
              >
                ₹50K - ₹1L
              </li>
              <li 
                className={priceFilter === '100000-plus' ? 'active' : ''} 
                onClick={() => setPriceFilter('100000-plus')}
              >
                Above ₹1L
              </li>
            </ul>
          </div>
        </div>

        <div className="mobile-products">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-badge">New Launch</div>
                <img src={product.image} alt={product.name} />
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="brand">{product.brand}</p>
                  <p className="price">₹{product.price.toLocaleString('en-IN')}</p>
                  <div className="product-actions">
                    <button 
                      className="add-to-cart" 
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </button>
                    <button className="buy-now">Buy Now</button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>No products found matching your filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MobileSection;