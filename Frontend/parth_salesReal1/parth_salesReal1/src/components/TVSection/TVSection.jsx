import React, { useState, useEffect } from 'react';
import './TVSection.css';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

const TVSection = () => {
  const [brandFilter, setBrandFilter] = useState('');
  const [sizeFilter, setSizeFilter] = useState('');
  const [tvProducts, setTvProducts] = useState([]);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      const allProducts = JSON.parse(savedProducts);
      const tvs = allProducts.filter(product => product.category === 'TVs');
      setTvProducts(tvs);
    }
  }, []);

  const filteredProducts = tvProducts.filter(product => {
    return (
      (brandFilter === '' || product.brand === brandFilter) &&
      (sizeFilter === '' || product.size === sizeFilter)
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

  const uniqueBrands = [...new Set(tvProducts.map(product => product.brand))];
  const uniqueSizes = [...new Set(tvProducts.map(product => product.size))];

  return (
    <div className="tv-section">
      <div className="tv-header">
        <h1>Premium Televisions</h1>
        <p>Immersive viewing experiences</p>
      </div>

      <div className="tv-container">
        <div className="tv-filters">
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
            <h3>Screen Size</h3>
            <ul>
              <li 
                className={sizeFilter === '' ? 'active' : ''} 
                onClick={() => setSizeFilter('')}
              >
                All Sizes
              </li>
              {uniqueSizes.map(size => (
                <li 
                  key={size}
                  className={sizeFilter === size ? 'active' : ''}
                  onClick={() => setSizeFilter(size)}
                >
                  {size}"
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="tv-products">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-badge">{product.size}"</div>
                <img src={product.image} alt={product.name} />
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="brand">{product.brand}</p>
                  <p className="price">₹{product.price.toLocaleString('en-IN')}</p>
                  <div className="product-specs">
                    <span>4K HDR</span>
                    <span>Smart TV</span>
                    <span>Dolby Atmos</span>
                  </div>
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

export default TVSection;