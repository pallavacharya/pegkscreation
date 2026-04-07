import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import { MOCK_MODELS } from '../mockData';
import './Gallery.css';

const Gallery = () => {
  const [savedItems, setSavedItems] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('savedModels') || '[]');
    setSavedItems(saved);
  }, []);

  const handleSave = (item) => {
    let newSaved;
    if (savedItems.find(s => s.id === item.id)) {
      newSaved = savedItems.filter(s => s.id !== item.id);
    } else {
      newSaved = [...savedItems, item];
    }
    setSavedItems(newSaved);
    localStorage.setItem('savedModels', JSON.stringify(newSaved));
  };

  return (
    <div className="page-content container">
      <header className="page-header">
        <h1 className="page-title">Featured Models</h1>
        <p className="page-subtitle">Discover the latest and greatest from our top creators.</p>
      </header>

      <div className="masonry-grid">
        {MOCK_MODELS.map(item => (
          <Card 
            key={item.id} 
            item={item} 
            onSave={handleSave}
            isSaved={!!savedItems.find(s => s.id === item.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Gallery;
