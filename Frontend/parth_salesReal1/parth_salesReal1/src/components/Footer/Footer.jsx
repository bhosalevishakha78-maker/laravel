import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import { FaLinkedin, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Newsletter Section */}
        <div className="footer-newsletter">
          <h3 className="footer-heading">Stay in touch with us</h3>
          <p className="footer-text">Get product updates, offers, discounts directly to your inbox</p>
          <div className="newsletter-form">
            <input 
              type="email" 
              placeholder="Enter Email Address" 
              className="newsletter-input"
            />
            <button className="newsletter-button">Subscribe</button>
          </div>
          <p className="footer-disclaimer">
            By selecting this option you agree with our <Link to="/privacy" className="footer-link">Privacy policy</Link> and <Link to="/terms" className="footer-link">Terms & Conditions</Link>
          </p>
          <div className="social-links">
            <span className="social-text">Follow us on Socials</span>
            <div className="social-icons">
              <a href="https://www.youtube.com/c/TechTipsParth" className="social-icon"><FaYoutube /></a>
              <a href="https://www.instagram.com/parthkulkarni__/" className="social-icon"><FaInstagram /></a>
              <a href="https://in.linkedin.com/in/parth-kulkarni-93bb372a4" className="social-icon"><FaLinkedin /></a>
              <a href="#" className="social-icon"><FaTwitter /></a>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/" className="footer-link">Home</Link></li>
            <li><Link to="/products" className="footer-link">Products</Link></li>
            <li><Link to="/about" className="footer-link">About Us</Link></li>
            <li><Link to="/contact" className="footer-link">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h3 className="footer-heading">Contact Us</h3>
          <ul className="footer-contact">
            <li>Email: info@parthsales.com</li>
            <li>Phone: 0000000000</li>
            <li>Address: Vishrambag Sangli</li>
          </ul>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="footer-bottom">
        <p>© 2025 Parth Sales. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;