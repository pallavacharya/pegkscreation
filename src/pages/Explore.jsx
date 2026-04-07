import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import Card from '../components/Card';
import { MOCK_MODELS } from '../mockData';
import './Explore.css';

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [savedItems, setSavedItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);

  const categories = ['All', 'Duplex', '2 & 3 BHK Flats', 'Office'];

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

  const filteredModels = MOCK_MODELS.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="page-content container explore-page">
      <div className="explore-header">
        <h1 className="page-title text-center">Explore</h1>
        <div className="search-wrapper">
          <SearchBar onSearch={setSearchQuery} />
        </div>
        
        <div className="category-filters">
          {categories.map(cat => (
            <button 
              key={cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="masonry-grid">
        {filteredModels.length > 0 ? (
          filteredModels.map(item => (
            <Card 
              key={item.id} 
              item={item} 
              onSave={handleSave}
              isSaved={!!savedItems.find(s => s.id === item.id)}
              onClick={(item) => setSelectedItem(item)}
            />
          ))
        ) : (
          <div className="empty-state">
            <p>No models found matching your criteria.</p>
          </div>
        )}
      </div>

      {selectedItem && (
        <div className="explore-modal-overlay" onClick={() => setSelectedItem(null)}>
          <div className="explore-modal-content" onClick={e => e.stopPropagation()}>
            <img src={selectedItem.image} alt={selectedItem.title} className="explore-modal-image" />
            <div className="explore-modal-details glass animate-fade-in">
              <h2>{selectedItem.title}</h2>
              <span className="badge price-badge">{selectedItem.price}</span>
              <p className="card-description" style={{ color: 'var(--text-main)', marginTop: '0.5rem' }}>{selectedItem.description}</p>
            </div>
            <button className="explore-modal-close" onClick={() => setSelectedItem(null)}>×</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Explore;
