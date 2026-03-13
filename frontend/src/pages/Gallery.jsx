import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import ArtworkCard from '../components/ArtworkCard';
import './Gallery.css';

const Gallery = () => {
  const [artworks, setArtworks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await api.get('/categories');
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchArtworks = async () => {
      setLoading(true);
      try {
        let url = '/artworks';
        const params = new URLSearchParams();
        if (selectedCategory) params.append('category', selectedCategory);
        if (searchQuery) params.append('keyword', searchQuery);
        
        if (params.toString()) {
          url += `?${params.toString()}`;
        }
        
        const { data } = await api.get(url);
        setArtworks(data);
      } catch (error) {
        console.error('Error fetching artworks:', error);
      } finally {
        setLoading(false);
      }
    };

    // Debounce search slightly
    const timerId = setTimeout(() => fetchArtworks(), 300);
    return () => clearTimeout(timerId);
  }, [selectedCategory, searchQuery]);

  return (
    <div className="gallery-page">
      <div className="gallery-header">
        <h1 className="gallery-title">Explore Artworks</h1>
        
        <div className="gallery-filters">
          <input 
            type="text" 
            placeholder="Search artworks..." 
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          
          <div className="category-chips">
            <button 
              className={`chip ${selectedCategory === '' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('')}
            >
              All
            </button>
            {categories.map(cat => (
              <button 
                key={cat._id}
                className={`chip ${selectedCategory === cat._id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat._id)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">Loading amazing art...</div>
      ) : artworks.length === 0 ? (
        <div className="empty-state">No artworks found matching your criteria.</div>
      ) : (
        <div className="masonry-grid">
          {artworks.map((artwork) => (
            <ArtworkCard key={artwork._id} artwork={artwork} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;
