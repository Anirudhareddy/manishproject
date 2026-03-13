import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import Button from '../components/Button';
import './ArtworkDetails.css';

const ArtworkDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [artwork, setArtwork] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [contactMessage, setContactMessage] = useState('');
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactSuccess, setContactSuccess] = useState('');

  useEffect(() => {
    const fetchArtwork = async () => {
      try {
        const { data } = await api.get(`/artworks/${id}`);
        setArtwork(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Error fetching artwork');
      } finally {
        setLoading(false);
      }
    };
    fetchArtwork();
  }, [id]);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/commissions', {
        artistId: artwork.artist._id,
        artworkId: artwork._id,
        message: contactMessage,
      });
      setContactSuccess('Message sent successfully! The artist will contact you soon.');
      setShowContactForm(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message');
    }
  };

  if (loading) return <div className="loading-state">Loading details...</div>;
  if (error && !artwork) return <div className="auth-error">{error}</div>;
  if (!artwork) return <div className="empty-state">Artwork not found.</div>;

  return (
    <div className="artwork-details-page">
      <div className="details-layout">
        <div className="details-image-container">
          <img 
            src={artwork.images[0] || 'https://via.placeholder.com/800'} 
            alt={artwork.title} 
            className="details-main-image" 
          />
        </div>
        
        <div className="details-info">
          <div className="details-header">
            <h1 className="details-title">{artwork.title}</h1>
            <p className="details-price">₹{artwork.price}</p>
          </div>

          <div className="details-meta">
            <span className="details-category">{artwork.category?.name}</span>
            {artwork.isSold && <span className="details-sold-badge">Sold</span>}
          </div>

          <div className="details-artist-card">
            <div className="artist-avatar">
              {artwork.artist?.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="artist-name">{artwork.artist?.name}</p>
              <p className="artist-bio-snippet">{artwork.artist?.bio || 'Independent Artist'}</p>
            </div>
          </div>

          <div className="details-description">
            <h3>About this piece</h3>
            <p>{artwork.description}</p>
          </div>

          <div className="details-actions">
            {!user ? (
              <div className="login-prompt">
                <p>Log in to contact the artist about this piece.</p>
                <Button to="/login" variant="primary">Log In</Button>
              </div>
            ) : user._id === artwork.artist._id ? (
              <Button to="/artist/dashboard" variant="secondary">Go to Dashboard</Button>
            ) : (
              <>
                {!showContactForm ? (
                  <Button 
                    variant="primary" 
                    onClick={() => setShowContactForm(true)}
                    className="full-width"
                    disabled={artwork.isSold}
                  >
                    {artwork.isSold ? 'Sold Out' : 'Contact Artist to Buy'}
                  </Button>
                ) : (
                  <form onSubmit={handleContactSubmit} className="contact-form">
                    <h4>Message to {artwork.artist.name}</h4>
                    <textarea 
                      className="form-control"
                      rows="4"
                      required
                      placeholder={`Hi ${artwork.artist.name}, I'm interested in buying ${artwork.title}...`}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                    ></textarea>
                    <div className="form-actions">
                      <Button variant="outline" onClick={() => setShowContactForm(false)} type="button">Cancel</Button>
                      <Button variant="primary" type="submit">Send Message</Button>
                    </div>
                  </form>
                )}
                {contactSuccess && <p className="success-message">{contactSuccess}</p>}
                {error && <p className="error-message">{error}</p>}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtworkDetails;
