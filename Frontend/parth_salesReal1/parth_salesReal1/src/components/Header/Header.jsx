import React, { useState, useCallback, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FaMapMarkerAlt,
  FaUser,
  FaShoppingCart,
  FaTimes,
  FaChevronDown,
  FaUserPlus,
  FaSearch,
  FaSignOutAlt
} from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import './Header.css';
import axiosInstance from '../../Api/axios';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';


const CLIENT_ID = "61017478592-6h5ghbd2fg21tfrqu95h6urv63ib108p.apps.googleusercontent.com";


const locations = [
  'Delhi', 'Mumbai', 'Bangalore', 'Kolkata',
  'Chennai', 'Hyderabad', 'Pune', 'Ahmedabad'
];


const navItems = [
  { path: '/', label: 'Home' },
  { path: '/mobiles', label: 'Mobiles' },
  { path: '/laptops', label: 'Laptops' },
  { path: '/trimmers', label: 'Trimmers' },
  { path: '/tvs', label: 'TVs' },
  { path: '/accessories', label: 'Accessories' }
];


// Helper: Try Web OTP API autofill if supported
const tryWebOtpApi = (onOtpReceived) => {
  if ('OTPCredential' in window) {
    const ac = new AbortController();
    navigator.credentials.get({
      otp: { transport: ['sms'] },
      signal: ac.signal
    }).then(otp => {
      if (otp && otp.code) {
        onOtpReceived(otp.code);
      }
      ac.abort();
    }).catch(() => ac.abort());
  }
};


const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems, removeFromCart, updateQuantity, totalItems, totalPrice } = useCart();


  // UI states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  // Modal controls
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);


  // Search and selection
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [user, setUser] = useState(null);


  // Auth tabs
  const [activeTab, setActiveTab] = useState('email');
  const [showEmailOTP, setShowEmailOTP] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpEmail, setOtpEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  // Error message UI
  const [formError, setFormError] = useState('');


  // On mount: restore session state
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoginOpen(false);
    } else {
      setIsLoginOpen(true);
    }
    const savedLocation = localStorage.getItem('selectedLocation');
    if (savedLocation) setSelectedLocation(savedLocation);
  }, []);


  // Whenever tab changes, reset OTP and errors
  useEffect(() => {
    setOtpSent(false);
    setOtpCode('');
    setOtpEmail('');
    setShowEmailOTP(false);
    setFormError('');
    setPhoneNumber('');
  }, [activeTab]);


  // Auto trigger Web OTP API when phone OTP input appears and OTP is sent
  useEffect(() => {
    if (otpSent && activeTab === 'phone') {
      tryWebOtpApi(setOtpCode);
    }
  }, [otpSent, activeTab]);


  // Only ever open one modal at once
  const openLogin = useCallback(() => {
    setIsLoginOpen(true);
    setIsSignupOpen(false);
    setActiveTab('email');
    setFormError('');
  }, []);


  const openSignup = useCallback(() => {
    setIsSignupOpen(true);
    setIsLoginOpen(false);
    setFormError('');
  }, []);


  const closeLogin = useCallback(() => setIsLoginOpen(false), []);
  const closeSignup = useCallback(() => setIsSignupOpen(false), []);


  const toggleCart = useCallback(() => setIsCartOpen(prev => !prev), []);
  const toggleLocation = useCallback(() => setIsLocationOpen(prev => !prev), []);


  // Search submit
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
    }
  };


  // Location
  const handleLocationSelect = (loc) => {
    setSelectedLocation(loc);
    localStorage.setItem('selectedLocation', loc);
    setIsLocationOpen(false);
  };


  // Cart quantity
  const handleQuantityChange = useCallback((id, change) => {
    const item = cartItems.find(item => item.id === id);
    if (item) {
      const newQuantity = item.quantity + change;
      if (newQuantity > 0) {
        updateQuantity(id, newQuantity);
      }
    }
  }, [cartItems, updateQuantity]);


  // Form: Email/password login
  const handlePasswordLogin = async (e) => {
    e.preventDefault();
    setFormError('');
    const email = e.target.elements.email.value;
    const password = e.target.elements.password.value;
    try {
      const res = await axiosInstance.post('/login', { email, password });
      const { token, user } = res.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setUser(user);
      setIsLoginOpen(false);
      navigate('/');
    } catch (error) {
      setFormError(error.response?.data?.message || error.message);
    }
  };


  const handleSignup = async (e) => {
    e.preventDefault();
    setFormError('');
    const name = e.target.elements.name.value;
    const email = e.target.elements.email.value;
    const password = e.target.elements.password.value;
    const confirmPassword = e.target.elements.confirmPassword.value;
    if (password !== confirmPassword) {
      setFormError('Passwords do not match');
      return;
    }
    try {
      const res = await axiosInstance.post('/register', {
        name,
        email,
        password,
        password_confirmation: confirmPassword,
      });
      const { token, user } = res.data;
      if (token) localStorage.setItem('token', token);
      if (user) localStorage.setItem('user', JSON.stringify(user));
      setUser(user);
      setIsSignupOpen(false);
      setIsLoginOpen(true);
    } catch (error) {
      setFormError(error.response?.data?.message || error.message);
    }
  };


  // Logout
  const handleLogout = async () => {
    try {
      await axiosInstance.post('/logout', {}, {
        withCredentials: true,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
    } catch (e) {}
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsLoginOpen(true);
    setIsSignupOpen(false);
    navigate('/');
  };


  // Google OAuth
  const handleGoogleSuccess = async (credentialResponse) => {
    setFormError('');
    try {
      const res = await axiosInstance.post('/auth/google', {
        credential: credentialResponse.credential
      });
      const { success, token, user, message } = res.data;
      if (success) {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        setUser(user);
        setIsLoginOpen(false);
        setIsSignupOpen(false);
        alert(message || 'Google login successful');
        navigate('/');
      } else {
        setFormError(message || 'Google login failed. Please try again.');
      }
    } catch (error) {
      setFormError(error.response?.data?.message || 'Google login failed. Please try again.');
    }
  };


  // Phone OTP Send
  const sendPhoneOTP = async () => {
    setFormError('');
    try {
      await axiosInstance.post("/send-phone-otp", { phone: phoneNumber });
      setOtpSent(true);
      alert('OTP sent to your phone!');
    } catch (error) {
      setFormError(error.response?.data?.message || "Failed to send OTP");
    }
  };

  // Phone OTP Verify
  const verifyPhoneOTP = async () => {
    setFormError('');
    try {
      const response = await axiosInstance.post("/verify-phone-otp", {
        phone: phoneNumber,
        otp: otpCode,
      });
      const { token, user } = response.data;
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      setUser(user);
      setIsLoginOpen(false);
      setFormError('');
      navigate("/");
    } catch (error) {
      setFormError(error.response?.data?.message || "Invalid OTP");
    }
  };


  return (
    <GoogleOAuthProvider clientId={CLIENT_ID}>
      <header className="header">
        {/* Top bar */}
        <div className="header-top">
          <div className="header-container">
            <Link to="/" className="logo">Parth Sales</Link>
            <div className="search-container">
              <form onSubmit={handleSearch} className="search-form">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="search-input"
                />
                <button type="submit" className="search-button">
                  <FaSearch />
                </button>
              </form>
            </div>
            <div className="header-utils">
              <div className="nav-item dropdown">
                <button
                  className="nav-link"
                  onClick={toggleLocation}
                  aria-expanded={isLocationOpen}
                  type="button"
                >
                  <FaMapMarkerAlt className="nav-icon" />
                  <span>{selectedLocation || 'Select Location'}</span>
                  <FaChevronDown className={`dropdown-arrow ${isLocationOpen ? 'open' : ''}`} />
                </button>
                {isLocationOpen && (
                  <div className="dropdown-content">
                    {locations.map(loc => (
                      <button
                        key={loc}
                        className="location-option"
                        onClick={() => handleLocationSelect(loc)}
                        type="button"
                      >{loc}</button>
                    ))}
                  </div>
                )}
              </div>
              <div className="nav-item">
                {user ? (
                  <div className="user-dropdown">
                    <button className="nav-link" type="button">
                      <FaUser className="nav-icon" />
                      <span>{user.name}</span>
                    </button>
                    <div className="dropdown-content">
                      <button className="location-option" onClick={handleLogout} type="button">
                        <FaSignOutAlt style={{ marginRight: '8px' }} />
                        Logout
                      </button>
                    </div>
                  </div>
                ) : (
                  <button className="nav-link" onClick={openLogin} type="button">
                    <FaUser className="nav-icon" />
                    <span>Login</span>
                  </button>
                )}
              </div>
              <div className="nav-item cart-icon">
                <button className="nav-link" onClick={toggleCart} type="button">
                  <FaShoppingCart className="nav-icon" />
                  <span>Cart</span>
                  {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
                </button>
                {isCartOpen && (
                  <div className="cart-dropdown">
                    <div className="cart-header">
                      <h3>Your Cart ({cartItems.length})</h3>
                      <button className="close-cart" onClick={toggleCart} aria-label="Close cart" type="button">
                        <FaTimes />
                      </button>
                    </div>
                    <div className="cart-items">
                      {cartItems.length > 0 ? (
                        <>
                          {cartItems.map(item => (
                            <div key={item.id} className="cart-item">
                              <img src={item.image} alt={item.name} className="cart-item-image" loading="lazy" />
                              <div className="cart-item-details">
                                <span className="item-name">{item.name}</span>
                                <span className="item-price">₹{item.price.toLocaleString('en-IN')}</span>
                                <div className="quantity-controls">
                                  <button
                                    onClick={e => { e.stopPropagation(); handleQuantityChange(item.id, -1); }}
                                    aria-label="Decrease quantity"
                                    type="button"
                                  >-</button>
                                  <span>{item.quantity}</span>
                                  <button
                                    onClick={e => { e.stopPropagation(); handleQuantityChange(item.id, 1); }}
                                    aria-label="Increase quantity"
                                    type="button"
                                  >+</button>
                                </div>
                              </div>
                              <button
                                className="remove-item"
                                onClick={e => { e.stopPropagation(); removeFromCart(item.id); }}
                                aria-label="Remove item"
                                type="button"
                              >×</button>
                            </div>
                          ))}
                          <div className="cart-total">
                            <span>Total:</span>
                            <span>₹{totalPrice.toLocaleString('en-IN')}</span>
                          </div>
                          <Link to="/cart" className="checkout-btn" onClick={toggleCart}>View Full Cart</Link>
                        </>
                      ) : (
                        <div className="empty-cart">
                          <p>Your cart is empty</p>
                          <Link to="/mobiles" onClick={toggleCart}>
                            Shop Now
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* Main nav */}
        <div className="header-bottom">
          <nav className="main-nav">
            <ul className="nav-list">
              {navItems.map((item) => (
                <li key={item.path} className="nav-item">
                  <Link
                    to={item.path}
                    className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>


        {/* --- AUTH MODALS --- */}
        {isLoginOpen && (
          <div className="auth-modal" onClick={e => e.target === e.currentTarget && closeLogin()}>
            <div className="auth-modal-content">
              <button className="close-modal" onClick={closeLogin} type="button">
                <FaTimes />
              </button>
              <h2>Login</h2>
              <div className="auth-tabs">
                <button
                  className={`auth-tab ${activeTab === 'email' ? 'active' : ''}`}
                  onClick={() => setActiveTab('email')}
                  type="button"
                >Email</button>
                <button
                  className={`auth-tab ${activeTab === 'phone' ? 'active' : ''}`}
                  onClick={() => setActiveTab('phone')}
                  type="button"
                >Phone</button>
              </div>
              {/* --- EMAIL OTP LOGIN TAB --- */}
              {activeTab === 'email' && (
                <>
                  {!showEmailOTP ? (
                    <form
                      className="auth-form"
                      onSubmit={async (e) => {
                        e.preventDefault();
                        setFormError('');
                        const email = e.target.elements.email.value;
                        try {
                          await axiosInstance.post("/send-email-otp", { email });
                          setOtpEmail(email);
                          setShowEmailOTP(true);
                          setOtpSent(true);
                          setFormError('');
                        } catch (error) {
                          setFormError(error.response?.data?.message || "Failed to send OTP");
                        }
                      }}
                    >
                      <div className="form-group">
                        <label>Email</label>
                        <input type="email" name="email" placeholder="Enter your email" required />
                      </div>
                      <button type="submit" className="auth-submit">Send OTP</button>
                      <div style={{ color: 'red' }}>{formError}</div>
                    </form>
                  ) : (
                    <form
                      className="auth-form"
                      onSubmit={async (e) => {
                        e.preventDefault();
                        setFormError('');
                        try {
                          const response = await axiosInstance.post("/verify-email-otp", {
                            email: otpEmail,
                            otp: otpCode,
                          });
                          const { token, user } = response.data;
                          localStorage.setItem("token", token);
                          localStorage.setItem("user", JSON.stringify(user));
                          setUser(user);
                          setIsLoginOpen(false);
                          setFormError('');
                          navigate("/");
                        } catch (error) {
                          setFormError(error.response?.data?.message || "Invalid OTP");
                        }
                      }}
                    >
                      <div className="form-group">
                        <label>Enter OTP sent to {otpEmail}</label>
                        <input
                          type="text"
                          name="otp"
                          value={otpCode}
                          onChange={e => setOtpCode(e.target.value)}
                          placeholder="Enter OTP"
                          required
                        />
                      </div>
                      <button type="submit" className="auth-submit">Verify OTP & Login</button>
                      <div style={{ color: 'red' }}>{formError}</div>
                    </form>
                  )}
                  <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                    <GoogleLogin
                      onSuccess={handleGoogleSuccess}
                      onError={() => setFormError("Google Login Failed")}
                      useOneTap
                    />
                  </div>
                </>
              )}
              {/* --- PHONE OTP LOGIN TAB --- */}
              {activeTab === 'phone' && (
                <>
                  {!otpSent ? (
                    <form
                      className="auth-form"
                      onSubmit={async (e) => {
                        e.preventDefault();
                        setFormError('');
                        await sendPhoneOTP();
                      }}
                    >
                      <div className="form-group">
                        <label>Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={phoneNumber}
                          onChange={e => setPhoneNumber(e.target.value)}
                          placeholder="Enter your phone number"
                          required
                        />
                      </div>
                      <button type="submit" className="auth-submit">Send OTP</button>
                      <div style={{ color: 'red' }}>{formError}</div>
                    </form>
                  ) : (
                    <form
                      className="auth-form"
                      onSubmit={async (e) => {
                        e.preventDefault();
                        await verifyPhoneOTP();
                      }}
                    >
                      <div className="form-group">
                        <label>Enter OTP sent to {phoneNumber}</label>
                        <input
                          type="text"
                          name="otp"
                          value={otpCode}
                          onChange={e => setOtpCode(e.target.value)}
                          placeholder="Enter OTP"
                          required
                        />
                      </div>
                      <button type="submit" className="auth-submit">Verify OTP & Login</button>
                      <div style={{ color: 'red' }}>{formError}</div>
                    </form>
                  )}
                </>
              )}


              <p className="auth-switch" style={{ textAlign: 'center', marginTop: '1rem' }}>
                Don’t have an account?{' '}
                <button type="button" onClick={openSignup}>Sign up</button>
              </p>
            </div>
          </div>
        )}


        {isSignupOpen && (
          <div className="auth-modal" onClick={e => e.target === e.currentTarget && closeSignup()}>
            <div className="auth-modal-content">
              <button className="close-modal" onClick={closeSignup} type="button">
                <FaTimes />
              </button>
              <h2>Sign Up</h2>
              <form className="auth-form" onSubmit={handleSignup}>
                <div className="form-group">
                  <label>Name</label>
                  <input type="text" name="name" placeholder="Enter your name" required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" placeholder="Enter your email" required />
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <input type="password" name="password" placeholder="Create a password" required />
                </div>
                <div className="form-group">
                  <label>Confirm Password</label>
                  <input type="password" name="confirmPassword" placeholder="Confirm your password" required />
                </div>
                <button type="submit" className="auth-submit">
                  <FaUserPlus /> Sign Up
                </button>
                <div style={{ color: 'red' }}>{formError}</div>
              </form>
              <div className="social-login">
                <p className="or-divider">OR</p>
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() => setFormError("Google Login Failed")}
                  theme="filled_blue"
                  size="large"
                  text="signup_with"
                  shape="rectangular"
                />
              </div>
              <p className="auth-switch" style={{ textAlign: 'center' }}>
                Already have an account?
                <button type="button" onClick={openLogin}>Login</button>
              </p>
            </div>
          </div>
        )}


      </header>
    </GoogleOAuthProvider>
  );
};


export default Header;
