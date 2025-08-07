import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import api from '../utils/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAdmin = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        if (token) {
          const { data } = await api.get('/admin/user');
          setAdmin(data);
        }
      } catch (error) {
        console.error('Failed to load admin:', error);
      } finally {
        setLoading(false);
      }
    };

    loadAdmin();
  }, []);

  const login = async (username, password) => {
    try {
      // Get CSRF cookie first
      await axios.get('http://localhost:8000/sanctum/csrf-cookie');
      
      const { data } = await api.post('/admin/login', { username, password });
      localStorage.setItem('admin_token', data.token);
      setAdmin(data.admin);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    }
  };

  const logout = async () => {
    try {
      await api.post('/admin/logout');
    } finally {
      localStorage.removeItem('admin_token');
      setAdmin(null);
    }
  };

  return (
    <AuthContext.Provider value={{ admin, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);