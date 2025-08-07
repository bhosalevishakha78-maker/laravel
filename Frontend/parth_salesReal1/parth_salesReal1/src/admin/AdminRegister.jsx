// src/pages/AdminRegister.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const AdminRegister = () => {
  const [form, setForm] = useState({
    company_name: "",
    address: "",
    number: "",
    password: "",
    password_confirmation: "",
  });
const navigate = useNavigate();
const goToAdminRegister = () => {
  navigate('/admin/register');
};
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8000/api/admin/register", form);
      alert("Admin registered successfully!");
    } catch (err) {
      alert("Error: " + (err.response?.data?.message || "Registration failed"));
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h2>Admin Registration</h2>
      <form onSubmit={handleSubmit}>
        <input name="company_name" onChange={handleChange} value={form.company_name} placeholder="Company Name" required /><br />
        <input name="address" onChange={handleChange} value={form.address} placeholder="Address" required /><br />
        <input name="number" onChange={handleChange} value={form.number} placeholder="Phone Number" required /><br />
        <input name="password" type="password" onChange={handleChange} value={form.password} placeholder="Password" required /><br />
        <input name="password_confirmation" type="password" onChange={handleChange} value={form.password_confirmation} placeholder="Confirm Password" required /><br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default AdminRegister;
