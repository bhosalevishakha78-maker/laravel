// App.js (updated)
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import HomePage from './components/HomePage/HomePage';
import MobileSection from './components/MobileSection/MobileSection';
import LaptopSection from './components/LaptopSection/LaptopSection';
import TrimmerSection from './components/TrimmerSection/TrimmerSection';
import TVSection from './components/TVSection/TVSection';
import AccessorySection from './components/AccessorySection/AccessorySection';
import OfferSection from './components/OfferSection/OfferSection';
import CartPage from './components/CartPage/CartPage';
import NotFound from './components/NotFound/NotFound';
import AdminPanel from './admin/AdminPanel';
import AdminLogin from './admin/AdminLogin';
import AdminProducts from './admin/AdminProducts';
import AdminOrders from './admin/AdminOrders';
import AdminSales from './admin/AdminSales';
import AdminRegister from './admin/AdminRegister';

const ProtectedRoute = ({ children, isAdmin = false }) => {
  const user = JSON.parse(localStorage.getItem('user')) || null;
  console.log('ProtectedRoute - user:', user, 'isAdmin:', isAdmin);
  
  if (!user) {
    console.log('Redirecting to login');
    return <Navigate to="/admin/login" replace />;
  }
  
  if (isAdmin && !user.isAdmin) {
    console.log('Redirecting to home - not admin');
    return <Navigate to="/" replace />;
  }
  
  return children;
};
function App() {
  useEffect(() => {
    // Initialize default products if none exist
    if (!localStorage.getItem('products') || JSON.parse(localStorage.getItem('products')).length === 0) {
      const defaultProducts = [
        {
          id: 1,
          name: 'iPhone 15 Pro',
          brand: 'Apple',
          price: 129900,
          image: 'https://via.placeholder.com/300x200?text=iPhone+15+Pro',
          category: 'Mobiles',
          stock: 50,
          description: 'Latest iPhone with A16 Bionic chip'
        },
        {
          id: 2,
          name: 'Galaxy S23 Ultra',
          brand: 'Samsung',
          price: 124999,
          image: 'https://via.placeholder.com/300x200?text=Galaxy+S23+Ultra',
          category: 'Mobiles',
          stock: 35,
          description: 'Powerful Android flagship with S Pen'
        },
        {
          id: 3,
          name: 'MacBook Pro M2',
          brand: 'Apple',
          price: 159900,
          image: 'https://via.placeholder.com/300x200?text=MacBook+Pro+M2',
          category: 'Laptops',
          stock: 20,
          description: 'Professional laptop with M2 chip'
        },
        {
          id: 4,
          name: 'XPS 15',
          brand: 'Dell',
          price: 149990,
          image: 'https://via.placeholder.com/300x200?text=XPS+15',
          category: 'Laptops',
          stock: 15,
          description: 'Premium Windows laptop with OLED display'
        },
        {
          id: 5,
          name: 'Philips BT3231',
          brand: 'Philips',
          price: 1499,
          image: 'https://via.placeholder.com/300x200?text=Philips+BT3231',
          category: 'Trimmers',
          stock: 100,
          description: 'Precision beard trimmer'
        },
        {
          id: 6,
          name: 'Samsung QLED 55"',
          brand: 'Samsung',
          price: 54999,
          image: 'https://via.placeholder.com/300x200?text=Samsung+QLED',
          category: 'TVs',
          stock: 25,
          description: '4K QLED Smart TV'
        },
        {
          id: 7,
          name: 'Wireless Earbuds Pro',
          brand: 'Sony',
          price: 4999,
          image: 'https://via.placeholder.com/300x200?text=Sony+Earbuds',
          category: 'Accessories',
          stock: 75,
          description: 'Noise cancelling wireless earbuds'
        }
      ];
      localStorage.setItem('products', JSON.stringify(defaultProducts));
    }

    // Initialize empty orders array if none exists
    if (!localStorage.getItem('orders')) {
      localStorage.setItem('orders', JSON.stringify([]));
    }

    // Initialize sales data if none exists
    if (!localStorage.getItem('salesData')) {
      const salesData = {
        summary: {
          totalRevenue: 0,
          totalOrders: 0,
          avgOrderValue: 0
        },
        categories: [
          {
            name: 'Mobiles',
            revenue: 0,
            unitsSold: 0
          },
          {
            name: 'Laptops',
            revenue: 0,
            unitsSold: 0
          },
          {
            name: 'Trimmers',
            revenue: 0,
            unitsSold: 0
          },
          {
            name: 'TVs',
            revenue: 0,
            unitsSold: 0
          },
          {
            name: 'Accessories',
            revenue: 0,
            unitsSold: 0
          }
        ],
        recentOrders: []
      };
      localStorage.setItem('salesData', JSON.stringify(salesData));
    }

    // Initialize admin user if none exists (for demo purposes)
    if (!localStorage.getItem('user')) {
      localStorage.setItem('user', JSON.stringify({
        username: 'admin',
        isAdmin: true,
        lastLogin: new Date().toISOString()
      }));
    }
  }, []);

  return (
    <CartProvider>
      <Router>
        <div className="app">
          <Header />
          <main className="main-content">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/mobiles" element={<MobileSection />} />
              <Route path="/laptops" element={<LaptopSection />} />
              <Route path="/trimmers" element={<TrimmerSection />} />
              <Route path="/tvs" element={<TVSection />} />
              <Route path="/accessories" element={<AccessorySection />} />
              <Route path="/offers" element={<OfferSection />} />
              
              {/* Protected User Routes */}
              <Route 
                path="/cart" 
                element={
                  <ProtectedRoute>
                    <CartPage />
                  </ProtectedRoute>
                } 
              />
              
              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
               <Route path="/admin/register" element={<AdminRegister />} />
                <Route 
                path="/admin/panel" 
                element={
                  <ProtectedRoute isAdmin={true}>
                    <AdminPanel />
                  </ProtectedRoute>
                }
              >
                <Route path="products" element={<AdminProducts />} />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="sales" element={<AdminSales />} />
                <Route index element={<AdminProducts />} />
              </Route>
              
              {/* 404 Not Found */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;