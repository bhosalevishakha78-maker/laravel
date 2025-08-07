import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import axios from 'axios';
import './admin.css';

const API_BASE_URL = 'http://localhost:8000/api/admin';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [message, setMessage] = useState('');
  const [productForm, setProductForm] = useState({
    name: '',
    brand: '',
    price: '',
    category: 'Mobiles',
    stock: '',
    description: '',
    image: null
  });
  const [previewImage, setPreviewImage] = useState('');
  const { fetchAdminData } = useOutletContext();
  
  const token = localStorage.getItem('admin_token');

  useEffect(() => {
    fetchProducts();
  }, [fetchAdminData]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/products`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const fetchedProducts = response?.data?.products;

      if (Array.isArray(fetchedProducts)) {
        setProducts(fetchedProducts);
      } else {
        console.warn('API returned unexpected format:', response.data);
        setProducts([]);
      }
    } catch (error) {
      console.error('Failed to fetch products:', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProductForm(prev => ({
      ...prev,
      [name]: ['price', 'stock'].includes(name) ? parseFloat(value) || 0 : value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProductForm(prev => ({ ...prev, image: file }));

      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    const formData = new FormData();
    formData.append('name', productForm.name);
    formData.append('brand', productForm.brand);
    formData.append('price', productForm.price);
    formData.append('stock', productForm.stock);
    formData.append('category', productForm.category);
    formData.append('description', productForm.description);

    if (productForm.image instanceof File) {
      formData.append('image', productForm.image);
    }

    try {
      const endpoint = editingProduct
        ? `${API_BASE_URL}/products/${editingProduct.id}?_method=PUT`
        : `${API_BASE_URL}/products`;

      const response = await axios.post(endpoint, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response?.data?.success) {
        setMessage(' Product saved successfully!');
        fetchProducts();
        fetchAdminData();
      } else {
        setMessage('Failed to save product.');
      }
    } catch (error) {
      console.error('Failed to save product:', error.response?.data || error);
      setMessage(' Error occurred while saving product.');
    } finally {
      resetForm();
    }
  };

  const editProduct = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      brand: product.brand,
      price: product.price,
      category: product.category,
      stock: product.stock,
      description: product.description || '',
      image: null
    });
    setPreviewImage(`${API_BASE_URL}/images/${product.image}`); // Update based on your Laravel image path
    setShowAddForm(true);
  };

  const deleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await axios.delete(`${API_BASE_URL}/products/${productId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      fetchProducts();
      fetchAdminData();
    } catch (error) {
      console.error('Failed to delete product:', error.response?.data || error);
    }
  };

  const resetForm = () => {
    setShowAddForm(false);
    setEditingProduct(null);
    setProductForm({
      name: '',
      brand: '',
      price: '',
      category: 'Mobiles',
      stock: '',
      description: '',
      image: null
    });
    setPreviewImage('');
  };

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div className="admin-products">
      <div className="admin-header">
        <h2>Product Management</h2>
        <button className="add-product-btn" onClick={() => {
          resetForm();
          setShowAddForm(true);
        }}>
          <i className="fas fa-plus"></i> Add Product
        </button>
      </div>

      {showAddForm && (
        <div className="product-form-modal">
          <div className="product-form-container">
            <div className="form-header">
              <h3>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
              <button className="close-btn" onClick={resetForm}>&times;</button>
            </div>
            <form onSubmit={handleSubmit} className="scrollable-form">
              <div className="form-columns">
                <div className="form-column">
                  <div className="form-group">
                    <label>Product Name *</label>
                    <input type="text" name="name" value={productForm.name} onChange={handleInputChange} required />
                  </div>
                  <div className="form-group">
                    <label>Brand *</label>
                    <input type="text" name="brand" value={productForm.brand} onChange={handleInputChange} required />
                  </div>
                  <div className="form-group">
                    <label>Price (₹) *</label>
                    <input type="number" name="price" value={productForm.price} onChange={handleInputChange} min="0" step="0.01" required />
                  </div>
                  <div className="form-group">
                    <label>Stock Quantity *</label>
                    <input type="number" name="stock" value={productForm.stock} onChange={handleInputChange} min="0" required />
                  </div>
                </div>
                <div className="form-column">
                  <div className="form-group">
                    <label>Category *</label>
                    <select name="category" value={productForm.category} onChange={handleInputChange} required>
                      <option value="Mobiles">Mobiles</option>
                      <option value="Laptops">Laptops</option>
                      <option value="Trimmers">Trimmers</option>
                      <option value="TVs">TVs</option>
                      <option value="Accessories">Accessories</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea name="description" value={productForm.description} onChange={handleInputChange} rows="3" />
                  </div>
                  <div className="form-group">
                    <label>Product Image *</label>
                    <input type="file" accept="image/*" onChange={handleImageChange} />
                    {previewImage && (
                      <div className="image-preview">
                            <img
                                src={products.image ? products.image : "/assets/no-image.png"}
                                alt="Product"
                                width="100"
                          />
                          </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="submit-btn">{editingProduct ? 'Update Product' : 'Add Product'}</button>
                <button type="button" className="cancel-btn" onClick={resetForm}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="table-container">
        <table className="products-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Image</th>
              <th>Name</th>
              <th>Brand</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map(product => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>
                    <img
                      src={`http://localhost:8000/storage/${product.image}`}
                      alt={product.name}
                      className="product-thumbnail"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                      }}
                    />
                  </td>
                  <td>{product.name}</td>
                  <td>{product.brand}</td>
                  <td>{product.category}</td>
                  <td>₹{product.price.toLocaleString('en-IN')}</td>
                  <td>{product.stock}</td>
                  <td>
                    <button className="edit-btn" onClick={() => editProduct(product)}><i className="fas fa-edit"></i></button>
                    <button className="delete-btn" onClick={() => deleteProduct(product.id)}><i className="fas fa-trash"></i></button>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="8" className="no-products">No products found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProducts;
