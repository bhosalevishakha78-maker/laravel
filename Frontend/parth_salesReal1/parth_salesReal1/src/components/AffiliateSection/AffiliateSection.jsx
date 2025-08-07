import React from 'react';
import './AffiliateSection.css';

const AffiliateSection = () => {
  return (
    <div className="affiliate-section">
      <h3 className="affiliate-title">Featured Partners</h3>
      <div className="affiliate-content">
        <div className="affiliate-item">
          <img src="partner1.jpg" alt="Partner 1" />
          <p>Special offer: 20% off with code PARTH20</p>
        </div>
        <div className="affiliate-item">
          <img src="partner2.jpg" alt="Partner 2" />
          <p>Limited time deal - Free shipping</p>
        </div>
        <div className="affiliate-item">
          <img src="partner3.jpg" alt="Partner 3" />
          <p>New arrivals - Shop now</p>
        </div>
      </div>
    </div>
  );
};

export default AffiliateSection;