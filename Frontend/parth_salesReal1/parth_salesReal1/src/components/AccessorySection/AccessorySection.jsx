import React, { useState, useEffect } from 'react';
import './AccessorySection.css';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

const AccessorySection = () => {
  const [brandFilter, setBrandFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [priceFilter, setPriceFilter] = useState('');
  const [accessoryProducts, setAccessoryProducts] = useState([]);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      const allProducts = JSON.parse(savedProducts);
      const accessories = allProducts.filter(product => product.category === 'Accessories');
      setAccessoryProducts(accessories);
    }
  }, []);

  const filteredProducts = accessoryProducts.filter(product => {
    return (
      (brandFilter === '' || product.brand === brandFilter) &&
      (categoryFilter === '' || product.subCategory === categoryFilter) &&
      (priceFilter === '' || (
        (priceFilter === 'under-3000' && product.price < 3000) ||
        (priceFilter === '3000-6000' && product.price >= 3000 && product.price <= 6000) ||
        (priceFilter === '6000-plus' && product.price > 6000)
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

  const uniqueCategories = [...new Set(accessoryProducts.map(product => product.subCategory))];
  const uniqueBrands = [...new Set(accessoryProducts.map(product => product.brand))];

  return (
    <div className="accessory-section">
      <div className="accessory-header">
        <h1>Tech Accessories</h1>
        <p>Essential add-ons for your devices</p>
      </div>

      <div className="accessory-container">
        <div className="accessory-filters">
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
            <h3>Category</h3>
            <ul>
              <li 
                className={categoryFilter === '' ? 'active' : ''} 
                onClick={() => setCategoryFilter('')}
              >
                All Categories
              </li>
              {uniqueCategories.map(category => (
                <li 
                  key={category}
                  className={categoryFilter === category ? 'active' : ''}
                  onClick={() => setCategoryFilter(category)}
                >
                  {category}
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
                className={priceFilter === 'under-3000' ? 'active' : ''} 
                onClick={() => setPriceFilter('under-3000')}
              >
                Under ₹3K
              </li>
              <li 
                className={priceFilter === '3000-6000' ? 'active' : ''} 
                onClick={() => setPriceFilter('3000-6000')}
              >
                ₹3K - ₹6K
              </li>
              <li 
                className={priceFilter === '6000-plus' ? 'active' : ''} 
                onClick={() => setPriceFilter('6000-plus')}
              >
                Above ₹6K
              </li>
            </ul>
          </div>
        </div>

        <div className="accessory-products">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-badge">{product.subCategory}</div>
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

export default AccessorySection;