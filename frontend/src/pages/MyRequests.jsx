import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const MyRequests = () => {
  const [commissions, setCommissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const { data } = await api.get('/commissions/my');
        setCommissions(data);
      } catch (error) {
        console.error('Error fetching requests', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, []);

  if (loading) return <div className="dashboard-container"><p>Loading your requests...</p></div>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>My Purchase Requests</h1>
        <p>Track the status of your inquiries to artists.</p>
      </div>

      <div className="commissions-list">
        {commissions.length === 0 ? (
          <p className="empty-state">You haven't made any requests yet. <Link to="/gallery">Explore the gallery!</Link></p>
        ) : (
          commissions.map(req => (
            <div key={req._id} className="request-card">
              <div className="req-info">
                <strong>You requested: </strong>
                <Link to={`/artworks/${req.artwork?._id}`} className="req-artwork">{req.artwork?.title || 'Unknown Artwork'}</Link>
                <p><strong>Artist:</strong> {req.artist?.name} ({req.artist?.email})</p>
                <p className="req-msg">Your message: "{req.message}"</p>
                <span className={`status-badge status-${req.status}`}>{req.status.toUpperCase()}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyRequests;
