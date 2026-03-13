import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import './Dashboard.css';
import Button from '../components/Button';

const ArtistDashboard = () => {
  const { user } = useContext(AuthContext);
  const [artworks, setArtworks] = useState([]);
  const [commissions, setCommissions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // UI Tabs
  const [activeTab, setActiveTab] = useState('artworks');

  // Upload Form State
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [newArtwork, setNewArtwork] = useState({ title: '', description: '', price: '', category: '' });
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [{ data: userArtworks }, { data: reqCommissions }, { data: cats }] = await Promise.all([
        api.get(`/artworks`),
        api.get('/commissions/received'),
        api.get('/categories')
      ]);
      // Filter the global artworks to only show ones by this user 
      // (in a real app, you'd add a GET /api/artworks/my route, doing it client-side for brevity here)
      setArtworks(userArtworks.filter(a => a.artist._id === user._id));
      setCommissions(reqCommissions);
      setCategories(cats);
    } catch (error) {
      console.error("Dashboard fetch error", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', newArtwork.title);
    formData.append('description', newArtwork.description);
    formData.append('price', newArtwork.price);
    formData.append('category', newArtwork.category);
    if (imageFile) {
      formData.append('images', imageFile);
    }

    try {
      setLoading(true);
      await api.post('/artworks', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setShowUploadForm(false);
      setNewArtwork({ title: '', description: '', price: '', category: '' });
      setImageFile(null);
      fetchDashboardData();
    } catch (error) {
      console.error('Upload error', error);
      alert('Failed to upload artwork');
    } finally {
      setLoading(false);
    }
  };

  const handleCommissionStatus = async (id, status) => {
    try {
      await api.put(`/commissions/${id}/status`, { status });
      fetchDashboardData();
    } catch (error) {
      alert('Failed to update status');
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Artist Dashboard</h1>
        <p>Manage your artworks, view commissions, and upload new pieces.</p>
      </div>

      <div className="dashboard-tabs">
        <button 
          className={`tab-btn ${activeTab === 'artworks' ? 'active' : ''}`}
          onClick={() => setActiveTab('artworks')}
        >
          My Artworks
        </button>
        <button 
          className={`tab-btn ${activeTab === 'commissions' ? 'active' : ''}`}
          onClick={() => setActiveTab('commissions')}
        >
          Requests ({commissions.length})
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'artworks' && (
          <div className="tab-panel">
            <div className="panel-header">
              <h2>Your Portfolio</h2>
              <Button variant="primary" onClick={() => setShowUploadForm(!showUploadForm)}>
                {showUploadForm ? 'Cancel Upload' : '+ Upload Artwork'}
              </Button>
            </div>

            {showUploadForm && (
              <form className="upload-form" onSubmit={handleUploadSubmit}>
                <h3>Upload New Artwork</h3>
                <div className="form-group">
                  <label>Title</label>
                  <input type="text" className="form-control" required 
                    value={newArtwork.title} onChange={e => setNewArtwork({...newArtwork, title: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea className="form-control" required 
                    value={newArtwork.description} onChange={e => setNewArtwork({...newArtwork, description: e.target.value})} />
                </div>
                <div className="form-row">
                  <div className="form-group half">
                    <label>Price (₹)</label>
                    <input type="number" className="form-control" required 
                      value={newArtwork.price} onChange={e => setNewArtwork({...newArtwork, price: e.target.value})} />
                  </div>
                  <div className="form-group half">
                    <label>Category</label>
                    <select className="form-control" required 
                      value={newArtwork.category} onChange={e => setNewArtwork({...newArtwork, category: e.target.value})}>
                      <option value="">Select Category</option>
                      {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group border-upload">
                  <label>Image File</label>
                  <input type="file" accept="image/*" className="form-control-file" required
                    onChange={e => setImageFile(e.target.files[0])} />
                </div>
                <Button type="submit" variant="primary" disabled={loading}>Submit Upload</Button>
              </form>
            )}

            <div className="portfolio-grid">
              {loading && !showUploadForm ? <p>Loading portfolio...</p> : artworks.length === 0 ? (
                <p className="empty-state">You haven't uploaded any artworks yet.</p>
              ) : (
                artworks.map(art => (
                  <div key={art._id} className="portfolio-card">
                    <img src={art.images[0]} alt={art.title} />
                    <div className="portfolio-info">
                      <h4>{art.title}</h4>
                      <p>₹{art.price}</p>
                      {art.isSold && <span className="badge-sold">Sold</span>}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'commissions' && (
          <div className="tab-panel">
            <h2>Buyer Requests</h2>
            <div className="commissions-list">
              {commissions.length === 0 ? (
                <p className="empty-state">No requests yet.</p>
              ) : (
                commissions.map(req => (
                  <div key={req._id} className="request-card">
                    <div className="req-info">
                      <strong>{req.customer.name}</strong> is interested in:
                      <p className="req-artwork">{req.artwork?.title || 'Unknown Artwork'}</p>
                      <p className="req-msg">"{req.message}"</p>
                      <span className={`status-badge status-${req.status}`}>{req.status.toUpperCase()}</span>
                    </div>
                    {req.status === 'pending' && (
                      <div className="req-actions">
                        <Button variant="outline" onClick={() => handleCommissionStatus(req._id, 'accepted')} className="btn-sm">Accept</Button>
                        <Button variant="danger" onClick={() => handleCommissionStatus(req._id, 'declined')} className="btn-sm">Decline</Button>
                      </div>
                    )}
                    {req.status === 'accepted' && (
                      <div className="req-actions">
                        <Button variant="primary" onClick={() => handleCommissionStatus(req._id, 'completed')} className="btn-sm">Mark Complete/Sold</Button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArtistDashboard;
