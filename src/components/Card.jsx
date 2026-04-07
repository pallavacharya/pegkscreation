import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Maximize2 } from 'lucide-react';
import './Card.css';

const Card = ({ item, onSave, isSaved, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  return (
    <>
    <div 
      className="card masonry-item animate-fade-in"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick && onClick(item)}
      style={{ cursor: 'pointer' }}
    >
      <div className="card-image-wrap">
        <img 
          src={item.image} 
          alt={item.title} 
          className="card-image"
          style={{ height: item.height || '300px' }}
          onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200'; }}
        />
        
        {isHovered && (
          <div className="card-overlay">
            <div className="card-overlay-top">
              <span className="badge price-badge">{item.price}</span>
              <button 
                className={`btn-icon ${isSaved ? 'saved' : ''}`}
                onClick={(e) => { e.stopPropagation(); onSave(item); }}
              >
                <Heart fill={isSaved ? 'var(--accent)' : 'none'} color={isSaved ? 'var(--accent)' : 'white'} size={20} />
              </button>
            </div>
            
            <div className="card-overlay-bottom">
              <div className="card-info">
                <h3 className="card-title">{item.title}</h3>
                <p className="card-description">{item.description}</p>
              </div>
              <div className="card-actions">
                <button 
                  className="btn-icon"
                  onClick={(e) => { e.stopPropagation(); navigate('/visualizer'); }}
                ><Maximize2 size={18} /></button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>

    </>
  );
};

export default Card;
