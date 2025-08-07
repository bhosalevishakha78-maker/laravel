import React from 'react';
import './HomePage.css';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { FaMobileAlt, FaLaptop, FaTv, FaHeadphones } from 'react-icons/fa';
import { GiElectric } from 'react-icons/gi';
import { BsSmartwatch } from 'react-icons/bs';


const HomePage = () => {
  const categories = [
    {
      name: "Mobiles",
      description: "Latest smartphones",
      link: "/mobiles",
      icon: <FaMobileAlt className="es-category-icon" />
    },
    {
      name: "Laptops",
      description: "Powerful machines",
      link: "/laptops",
      icon: <FaLaptop className="es-category-icon" />
    },
    {
      name: "Trimmers",
      description: "Precision grooming",
      link: "/trimmers",
      icon: <GiElectric className="es-category-icon" />
    },
    {
      name: "TVs",
      description: "Immersive viewing",
      link: "/tvs",
      icon: <FaTv className="es-category-icon" />
    },
    {
      name: "Accessories",
      description: "Essential add-ons",
      link: "/accessories",
      icon: <FaHeadphones className="es-category-icon" />
    }
  ];

  const benefits = [
    {
      title: "2-Year Warranty",
      description: "Extended protection for peace of mind",
      icon: "🛡️"
    },
    {
      title: "Free Shipping",
      description: "Fast delivery with no extra costs",
      icon: "🚚"
    },
    {
      title: "24/7 Support",
      description: "Always here when you need us",
      icon: "🛟"
    }
  ];

  const carouselSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    pauseOnHover: true
  };

  const carouselItems = [
    {
      title: "New iPhone 15 Pro Collection",
      subtitle: "Experience the pinnacle of smartphone technology",
      price: "From ₹1,29,900",
      oldPrice: "₹1,39,900",
      link: "/mobiles"
    },
    {
      title: "MacBook Pro M2",
      subtitle: "Next-level performance for professionals",
      price: "From ₹1,49,900",
      oldPrice: "₹1,59,900",
      link: "/laptops"
    },
    {
      title: "Samsung QLED 4K TV",
      subtitle: "Cinematic experience at home",
      price: "From ₹79,999",
      oldPrice: "₹89,999",
      link: "/Tvs"
    }
  ];

  return (
    <div className="Parth-sales-homepage">
      {/* Hero Section */}
      <section className="es-hero">
        <div className="es-hero-content">
          <h1 className="es-hero-title">Elevate Your Tech Experience</h1>
          <p className="es-hero-subtitle">Premium Electronics With Exclusive Benefits</p>
          
          <div className="es-benefits-container">
            {benefits.map((benefit, index) => (
              <div key={index} className="es-benefit-box">
                <div className="es-benefit-icon">{benefit.icon}</div>
                <h3 className="es-benefit-title">{benefit.title}</h3>
                <p className="es-benefit-description">{benefit.description}</p>
              </div>
            ))}
          </div>
          
          <button className="es-hero-button">Explore Premium Collection</button>
        </div>
      </section>

      {/* Carousel Banner - Now in the middle */}
      <section className="es-carousel-section">
        <div className="es-container">
          <Slider {...carouselSettings}>
            {carouselItems.map((item, index) => (
              <div key={index} className="es-carousel-item">
                <div className="es-carousel-content">
                  <h2>{item.title}</h2>
                  <p>{item.subtitle}</p>
                  <div className="es-price-container">
                    <span className="es-current-price">{item.price}</span>
                    <span className="es-old-price">{item.oldPrice}</span>
                  </div>
                  <Link to={item.link} className="es-carousel-button">
                    Shop Now →
                  </Link>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="ps-benefits">
        <div className="ps-benefits-container">
          <div className="ps-benefit-item">
            <h3>Premium Quality</h3>
            <p>Products that meet the highest standards of excellence</p>
          </div>
          <div className="ps-benefit-item">
            <h3>Fast Delivery</h3>
            <p>Get your products faster than ever before</p>
          </div>
          <div className="ps-benefit-item">
            <h3>Easy Returns</h3>
            <p>Hassle-free return policy for your convenience</p>
          </div>
        </div>
      </section>

      {/* Shop by Category Section */}
      <section className="es-categories">
        <div className="es-container">
          <h2 className="es-section-title">Shop by Category</h2>
          <p className="es-section-subtitle">Discover our premium collections</p>
          
          <div className="es-categories-grid">
            {categories.map((category, index) => (
              <div key={index} className="es-category-card">
                <div className="es-category-icon-wrapper">{category.icon}</div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <Link to={category.link} className="es-category-link">
                  Shop Now →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;