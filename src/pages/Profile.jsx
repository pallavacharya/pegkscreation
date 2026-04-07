import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import { MOCK_MODELS } from '../mockData';
import { Settings, Image, Heart, Users, MapPin, Link as LinkIcon, Edit2 } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState({
    name: 'Engineering Student',
    username: '@engineeringstud',
    bio: 'Aspiring Architect & Engineering Student at VIT. Exploring 3D real estate solutions.',
    location: 'Cyber City, Neo Earth',
    website: 'neoart.design',
    joined: 'Jan 2026',
    stats: {
      models: 24,
      saved: 128,
      followers: '12.4k',
      following: 342
    },
    avatar: 'https://i.pravatar.cc/150?u=neoart',
    cover: 'https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&q=80&w=1200'
  });

  const [savedItems, setSavedItems] = useState([]);
  
  useEffect(() => {
    let saved = JSON.parse(localStorage.getItem('savedModels') || 'null');
    if (!saved || saved.length === 0) {
      saved = MOCK_MODELS.slice(0, 4);
      localStorage.setItem('savedModels', JSON.stringify(saved));
    }
    setSavedItems(saved);
  }, []);

  const handleSave = (item) => {
    const newSaved = savedItems.filter(s => s.id !== item.id);
    setSavedItems(newSaved);
    localStorage.setItem('savedModels', JSON.stringify(newSaved));
  };

  return (
    <div className="page-content profile-page">
      <div className="profile-cover">
        <img src={user.cover} alt="Cover" className="cover-img" />
        <div className="cover-overlay"></div>
        <button className="btn-edit-cover glass" onClick={() => console.log('Edit clicked')}><Edit2 size={16} /> Edit Cover</button>
      </div>

      <div className="container">
        <div className="profile-header">
          <div className="profile-avatar-wrap">
            <img src={user.avatar} alt={user.name} className="profile-avatar" />
            <button className="btn-edit-avatar" onClick={() => console.log('Edit clicked')}><Edit2 size={14} /></button>
          </div>

          <div className="profile-actions">
            {isEditing ? (
              <button className="btn btn-primary" onClick={() => setIsEditing(false)}>Save Profile</button>
            ) : (
              <button className="btn btn-primary" onClick={() => setIsEditing(true)}>Edit Profile</button>
            )}
          </div>
        </div>

        <div className="profile-info">
          {isEditing ? (
            <div className="edit-form" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '400px', marginBottom: '1.5rem' }}>
              <input type="text" className="input-glass" value={user.name} onChange={e => setUser({...user, name: e.target.value})} placeholder="Name" />
              <textarea className="input-glass" value={user.bio} onChange={e => setUser({...user, bio: e.target.value})} placeholder="Bio" style={{ minHeight: '80px', resize: 'vertical' }} />
              <input type="text" className="input-glass" value={user.location} onChange={e => setUser({...user, location: e.target.value})} placeholder="Location" />
            </div>
          ) : (
            <>
              <h1 className="profile-name">{user.name}</h1>
              <p className="profile-username">{user.username}</p>
              <p className="profile-bio">{user.bio}</p>
              
              <div className="profile-meta">
                <span><MapPin size={16} /> {user.location}</span>
                <span><LinkIcon size={16} /> <a href="#">{user.website}</a></span>
              </div>
            </>
          )}

          <div className="profile-stats">
            <div className="stat-item">
              <span className="stat-value">{user.stats.followers}</span>
              <span className="stat-label">Followers</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{user.stats.following}</span>
              <span className="stat-label">Following</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{user.stats.models}</span>
              <span className="stat-label">Models</span>
            </div>
          </div>
        </div>

        <div className="profile-tabs">
          <button className="tab active"><Image size={18} /> Models</button>
          <button className="tab"><Heart size={18} /> Favorites</button>
          <button className="tab"><Users size={18} /> Collections</button>
        </div>

        <div className="profile-content">
          <div className="masonry-grid">
            {savedItems.length > 0 ? (
              savedItems.map(item => (
                <Card 
                  key={item.id} 
                  item={item} 
                  onSave={handleSave}
                  isSaved={true}
                />
              ))
            ) : (
              <div className="empty-state" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem', color: 'var(--text-muted)', border: '1px dashed var(--border)', borderRadius: '1rem' }}>
                <Heart size={48} color="var(--text-muted)" style={{ marginBottom: '1rem', opacity: 0.5 }} />
                <h2>No saved inspiration</h2>
                <p>You haven't saved any models yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
