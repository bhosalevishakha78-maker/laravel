import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './CartPage.css';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();
  const [checkoutInfo, setCheckoutInfo] = useState({
    name: '',
    email: '',
    address: '',
    phone: ''
  });
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCheckoutInfo({
      ...checkoutInfo,
      [name]: value
    });
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    setError('');
    
    // Validate form
    if (!checkoutInfo.name.trim()) {
      setError('Please enter your name');
      return;
    }
    if (!checkoutInfo.email.trim()) {
      setError('Please enter your email');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(checkoutInfo.email)) {
      setError('Please enter a valid email address');
      return;
    }
    if (!checkoutInfo.address.trim()) {
      setError('Please enter your address');
      return;
    }
    if (!checkoutInfo.phone.trim()) {
      setError('Please enter your phone number');
      return;
    }
    if (!/^\d{10}$/.test(checkoutInfo.phone)) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }
    
    // Create order
    const order = {
      id: Date.now(),
      date: new Date().toISOString(),
      items: [...cartItems],
      total: totalPrice,
      customer: {
        name: checkoutInfo.name.trim(),
        email: checkoutInfo.email.trim(),
        address: checkoutInfo.address.trim(),
        phone: checkoutInfo.phone.trim()
      },
      status: 'pending'
    };
    
    try {
      // Save order to localStorage
      const existingOrders = JSON.parse(localStorage.getItem('orders')) || [];
      const updatedOrders = [...existingOrders, order];
      localStorage.setItem('orders', JSON.stringify(updatedOrders));
      
      // Update sales data
      updateSalesData(cartItems, totalPrice);
      
      // Clear cart
      clearCart();
      
      // Show success message and redirect
      alert(`Order #${order.id} has been placed successfully!`);
      navigate('/');
    } catch (err) {
      console.error('Error saving order:', err);
      setError('Failed to place order. Please try again.');
    }
  };

  const updateSalesData = (items, orderTotal) => {
    try {
      const existingSales = JSON.parse(localStorage.getItem('salesData')) || {
        summary: {
          totalRevenue: 0,
          totalOrders: 0,
          avgOrderValue: 0
        },
        categories: [
          { name: 'Mobiles', revenue: 0, unitsSold: 0 },
          { name: 'Laptops', revenue: 0, unitsSold: 0 },
          { name: 'Trimmers', revenue: 0, unitsSold: 0 },
          { name: 'TVs', revenue: 0, unitsSold: 0 },
          { name: 'Accessories', revenue: 0, unitsSold: 0 }
        ],
        recentOrders: []
      };
      
      // Update summary
      existingSales.summary.totalRevenue += orderTotal;
      existingSales.summary.totalOrders += 1;
      existingSales.summary.avgOrderValue = 
        existingSales.summary.totalRevenue / existingSales.summary.totalOrders;
      
      // Update categories
      items.forEach(item => {
        const category = existingSales.categories.find(cat => cat.name === item.category);
        if (category) {
          category.revenue += item.price * item.quantity;
          category.unitsSold += item.quantity;
        }
      });
      
      // Update recent orders (keep only last 5)
      existingSales.recentOrders.unshift({
        id: Date.now(),
        total: orderTotal,
        date: new Date().toISOString(),
        itemsCount: items.length
      });
      if (existingSales.recentOrders.length > 5) {
        existingSales.recentOrders.pop();
      }
      
      localStorage.setItem('salesData', JSON.stringify(existingSales));
    } catch (err) {
      console.error('Error updating sales data:', err);
    }
  };

  const handleQuantityChange = (id, change) => {
    const item = cartItems.find(item => item.id === id);
    if (item) {
      const newQuantity = item.quantity + change;
      if (newQuantity > 0) {
        updateQuantity(id, newQuantity);
      } else {
        removeFromCart(id);
      }
    }
  };

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Your Shopping Cart</h1>
      </div>
      
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button 
            onClick={() => navigate('/')} 
            className="continue-shopping-btn"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="cart-container">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img 
                  src={item.image || 'https://via.placeholder.com/150'} 
                  alt={item.name} 
                  className="item-image" 
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/150';
                  }}
                />
                <div className="item-details">
                  <h3 className="item-title">{item.name}</h3>
                  <p className="item-brand">{item.brand}</p>
                  <p className="item-price">₹{item.price.toLocaleString('en-IN')}</p>
                </div>
                <div className="quantity-controls">
                  <button 
                    onClick={() => handleQuantityChange(item.id, -1)}
                    className="quantity-btn"
                  >
                    -
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange(item.id, 1)}
                    className="quantity-btn"
                  >
                    +
                  </button>
                </div>
                <button 
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <h2 className="summary-title">Order Summary</h2>
            <div className="summary-row">
              <span className="summary-label">Subtotal</span>
              <span className="summary-value">₹{totalPrice.toLocaleString('en-IN')}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Shipping</span>
              <span className="summary-value">FREE</span>
            </div>
            <div className="summary-row total">
              <span className="summary-label">Total</span>
              <span className="summary-value">₹{totalPrice.toLocaleString('en-IN')}</span>
            </div>
            
            {!isCheckingOut ? (
              <button 
                className="checkout-btn" 
                onClick={() => setIsCheckingOut(true)}
              >
                Proceed to Checkout
              </button>
            ) : (
              <form onSubmit={handleCheckout} className="checkout-form">
                {error && <div className="error-message">{error}</div>}
                
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={checkoutInfo.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={checkoutInfo.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your email"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="address">Address</label>
                  <textarea
                    id="address"
                    name="address"
                    value={checkoutInfo.address}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your shipping address"
                    rows="3"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={checkoutInfo.phone}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your 10-digit phone number"
                    pattern="[0-9]{10}"
                    maxLength="10"
                  />
                </div>
                <div className="form-actions">
                  <button type="submit" className="checkout-btn">
                    Place Order
                  </button>
                  <button 
                    type="button" 
                    className="checkout-btn secondary"
                    onClick={() => setIsCheckingOut(false)}
                  >
                    Back to Cart
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;