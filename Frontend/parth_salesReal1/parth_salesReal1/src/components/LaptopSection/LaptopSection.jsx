import React, { useState, useEffect } from 'react';
import './LaptopSection.css';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

const LaptopSection = () => {
  const [brandFilter, setBrandFilter] = useState('');
  const [priceFilter, setPriceFilter] = useState('');
  const [laptopProducts, setLaptopProducts] = useState([]);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      const allProducts = JSON.parse(savedProducts);
      const laptops = allProducts.filter(product => product.category === 'Laptops');
      setLaptopProducts(laptops);
    }
  }, []);

  const filteredProducts = laptopProducts.filter(product => {
    return (
      (brandFilter === '' || product.brand === brandFilter) &&
      (priceFilter === '' || (
        (priceFilter === 'under-100000' && product.price < 100000) ||
        (priceFilter === '100000-150000' && product.price >= 100000 && product.price <= 150000) ||
        (priceFilter === '150000-plus' && product.price > 150000)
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

  const uniqueBrands = [...new Set(laptopProducts.map(product => product.brand))];

  return (
    <div className="laptop-section">
      <div className="laptop-header">
        <h1>Premium Laptops</h1>
        <p>Powerful machines for professionals</p>
      </div>

      <div className="laptop-container">
        <div className="laptop-filters">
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
                className={priceFilter === 'under-100000' ? 'active' : ''} 
                onClick={() => setPriceFilter('under-100000')}
              >
                Under ₹1L
              </li>
              <li 
                className={priceFilter === '100000-150000' ? 'active' : ''} 
                onClick={() => setPriceFilter('100000-150000')}
              >
                ₹1L - ₹1.5L
              </li>
              <li 
                className={priceFilter === '150000-plus' ? 'active' : ''} 
                onClick={() => setPriceFilter('150000-plus')}
              >
                Above ₹1.5L
              </li>
            </ul>
          </div>
        </div>

        <div className="laptop-products">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-badge">Best Seller</div>
                <img src={product.image} alt={product.name} />
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="brand">{product.brand}</p>
                  <p className="price">₹{product.price.toLocaleString('en-IN')}</p>
                  <div className="product-specs">
                    <span>16GB RAM</span>
                    <span>1TB SSD</span>
                    <span>Intel i7</span>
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

export default LaptopSection;