import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import ArtworkCard from '../components/ArtworkCard';
import Button from '../components/Button';
import './Home.css';

const Home = () => {
  const [featuredArtworks, setFeaturedArtworks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArtworks = async () => {
      try {
        const { data } = await api.get('/artworks');
        // Simple way to get 8 recent artworks for homepage
        setFeaturedArtworks(data.slice(0, 8)); 
      } catch (error) {
        console.error('Error fetching artworks:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchArtworks();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Discover & Support <br />
            <span className="text-accent">Independent Artists</span>
          </h1>
          <p className="hero-subtitle">
            A vibrant marketplace bringing incredible creators directly to you.
            No middlemen, just pure art.
          </p>
          <div className="hero-actions">
            <Button to="/gallery" variant="primary" className="hero-btn">
              Explore Gallery
            </Button>
            <Button to="/register" variant="secondary" className="hero-btn">
              Join as Artist
            </Button>
          </div>
        </div>
        <div className="hero-image-placeholder">
          {/* Aesthetic background or large piece of featured art can go here */}
          <div className="aesthetic-blob blob-1"></div>
          <div className="aesthetic-blob blob-2"></div>
        </div>
      </section>

      {/* Featured Artworks Section */}
      <section className="featured-section">
        <div className="section-header">
          <h2>Featured Works</h2>
          <Link to="/gallery" className="link-view-all">View All Artworks &rarr;</Link>
        </div>

        {loading ? (
          <div className="loading-state">Loading amazing art...</div>
        ) : (
          <div className="masonry-grid">
            {featuredArtworks.map((artwork) => (
              <ArtworkCard key={artwork._id} artwork={artwork} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
