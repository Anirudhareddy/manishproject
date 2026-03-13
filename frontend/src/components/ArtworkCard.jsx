import React from 'react';
import { Link } from 'react-router-dom';
import './ArtworkCard.css';

const ArtworkCard = ({ artwork }) => {
  return (
    <div className="card masonry-item">
      <Link to={`/artworks/${artwork._id}`}>
        <div className="card-image-wrap">
          <img 
            src={artwork.images[0] || 'https://via.placeholder.com/400'} 
            alt={artwork.title} 
            className="card-image" 
          />
        </div>
      </Link>
      
      <div className="card-content">
        <Link to={`/artworks/${artwork._id}`}>
          <h3 className="card-title">{artwork.title}</h3>
        </Link>
        <p className="card-subtitle">by {artwork.artist?.name || 'Unknown Artist'}</p>
        
        <div className="card-footer">
          <span className="card-price">₹{artwork.price}</span>
        </div>
      </div>
    </div>
  );
};

export default ArtworkCard;
