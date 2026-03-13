import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import './Dashboard.css';
import Button from '../components/Button';

const AdminDashboard = () => {
  const [categories, setCategories] = useState([]);
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/categories');
      setCategories(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    try {
      await api.post('/categories', { name: newCatName, description: newCatDesc });
      setNewCatName('');
      setNewCatDesc('');
      fetchCategories();
    } catch (error) {
      alert('Failed to create category');
    }
  };

  const handleDeleteCategory = async (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await api.delete(`/categories/${id}`);
        fetchCategories();
      } catch (error) {
        alert('Failed to delete category');
      }
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Admin Control Panel</h1>
        <p>Manage marketplace categories and system settings.</p>
      </div>

      <div className="tab-panel">
        <div className="panel-header">
          <h2>Manage Categories</h2>
        </div>

        <form className="upload-form" onSubmit={handleCreateCategory}>
          <h3>Add New Category</h3>
          <div className="form-group">
            <label>Category Name</label>
            <input type="text" className="form-control" required 
              value={newCatName} onChange={e => setNewCatName(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <input type="text" className="form-control" required 
              value={newCatDesc} onChange={e => setNewCatDesc(e.target.value)} />
          </div>
          <Button type="submit" variant="primary">Add Category</Button>
        </form>

        <div className="commissions-list" style={{ marginTop: '2rem' }}>
          <h3>Existing Categories</h3>
          {loading ? <p>Loading categories...</p> : categories.map(cat => (
            <div key={cat._id} className="request-card">
              <div className="req-info">
                <strong>{cat.name}</strong>
                <p>{cat.description}</p>
              </div>
              <div className="req-actions">
                <Button variant="danger" onClick={() => handleDeleteCategory(cat._id)} className="btn-sm">
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
