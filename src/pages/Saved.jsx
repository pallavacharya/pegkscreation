import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import { Heart } from 'lucide-react';
import './Saved.css';

const Saved = () => {
  const [savedItems, setSavedItems] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('savedModels') || '[]');
    setSavedItems(saved);
  }, []);

  const handleSave = (item) => {
    // Determine if removing
    const newSaved = savedItems.filter(s => s.id !== item.id);
    setSavedItems(newSaved);
    localStorage.setItem('savedModels', JSON.stringify(newSaved));
  };

  return (
    <div className="page-content container">
      <header className="page-header saved-header">
        <div>
          <h1 className="page-title"><Heart className="title-icon" color="var(--accent)" fill="var(--accent)" /> Saved Models</h1>
          <p className="page-subtitle">Your personal collection of favorite 3D assets.</p>
        </div>
        <div className="saved-stats glass">
          <span className="stat-number">{savedItems.length}</span>
          <span className="stat-label">Items</span>
        </div>
      </header>

      {savedItems.length > 0 ? (
        <div className="masonry-grid">
          {savedItems.map(item => (
            <Card 
              key={item.id} 
              item={item} 
              onSave={handleSave}
              isSaved={true}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Heart size={48} color="var(--text-muted)" style={{ marginBottom: '1rem', opacity: 0.5 }} />
          <h2>No saved models yet</h2>
          <p>Explore the gallery and click the heart icon to save your favorite models here.</p>
        </div>
      )}
    </div>
  );
};

export default Saved;
