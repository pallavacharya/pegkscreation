import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import './Visualizer.css';

const Visualizer = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="visualizer-page">
      {isLoading && (
        <div className="visualizer-loader">
          <div className="spinner"></div>
          <p>Loading 3D Environment...</p>
        </div>
      )}
      
      <div className="visualizer-container">
        <iframe 
          title="Architectural Model" 
          src="https://sketchfab.com/models/66cdd5caa4b44157b1928bbc626b18c7/embed?autostart=1&internal=1&ui_infos=0&ui_watermark=0" 
          className="visualizer-iframe"
          allow="autoplay; fullscreen; vr"
          onLoad={() => setIsLoading(false)}
        ></iframe>
      </div>

      <div className={`visualizer-ui ${isLoading ? 'hidden' : ''}`}>
        <button className="btn-back-gallery glass" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} /> Back to Gallery
        </button>
        
        <div className="visualizer-info-card glass animate-slide-in">
          <h1 className="project-title">Bażant II Virtual Walkthrough</h1>
        </div>
      </div>
    </div>
  );
};

export default Visualizer;
