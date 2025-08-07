import React, { useState, useEffect } from 'react';
import './TrimmerSection.css';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

const TrimmerSection = () => {
  const [brandFilter, setBrandFilter] = useState('');
  const [priceFilter, setPriceFilter] = useState('');
  const [trimmerProducts, setTrimmerProducts] = useState([]);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      const allProducts = JSON.parse(savedProducts);
      const trimmers = allProducts.filter(product => product.category === 'Trimmers');
      setTrimmerProducts(trimmers);
    }
  }, []);

  const filteredProducts = trimmerProducts.filter(product => {
    return (
      (brandFilter === '' || product.brand === brandFilter) &&
      (priceFilter === '' || (
        (priceFilter === 'under-1000' && product.price < 1000) ||
        (priceFilter === '1000-1500' && product.price >= 1000 && product.price <= 1500) ||
        (priceFilter === '1500-plus' && product.price > 1500)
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

  const uniqueBrands = [...new Set(trimmerProducts.map(product => product.brand))];

  return (
    <div className="trimmer-section">
      <div className="trimmer-header">
        <h1>Premium Trimmers</h1>
        <p>Precision grooming tools for every need</p>
      </div>

      <div className="trimmer-container">
        <div className="trimmer-filters">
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
                className={priceFilter === 'under-1000' ? 'active' : ''} 
                onClick={() => setPriceFilter('under-1000')}
              >
                Under ₹1K
              </li>
              <li 
                className={priceFilter === '1000-1500' ? 'active' : ''} 
                onClick={() => setPriceFilter('1000-1500')}
              >
                ₹1K - ₹1.5K
              </li>
              <li 
                className={priceFilter === '1500-plus' ? 'active' : ''} 
                onClick={() => setPriceFilter('1500-plus')}
              >
                Above ₹1.5K
              </li>
            </ul>
          </div>
        </div>

        <div className="trimmer-products">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-badge">{product.type}</div>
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

export default TrimmerSection;