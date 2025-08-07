// src/components/CartIcon/CartIcon.jsx
import React from 'react';
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import './CartIcon.css';

const CartIcon = () => {
  const { cartItems } = useCart();
  
  return (
    <Link to="/cart" className="cart-icon">
      <FaShoppingCart />
      {cartItems.length > 0 && (
        <span className="cart-count">{cartItems.length}</span>
      )}
    </Link>
  );
};

export default CartIcon;