import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Box, Zap, Globe } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="page-content home-page">
      <div className="container">
        <section className="hero">
          <div className="hero-content animate-fade-in">
            <h1 className="hero-title">
              Visualize Your <span className="text-accent pulse-anim">Dream Space</span> in 3D
            </h1>
            <p className="hero-subtitle">
              The premier platform for architectural inspiration. Explore high-quality Duplexes, Flats, and Modern Offices.
            </p>
            <div className="hero-actions">
              <Link to="/explore" className="btn btn-primary">
                Explore Now <ArrowRight size={18} />
              </Link>
              <Link to="/auth" className="btn btn-glass">
                Join Community
              </Link>
            </div>
          </div>
          
          <div className="features grid">
            <div className="feature-card glass">
              <Box className="feature-icon" />
              <h3>Vast Library</h3>
              <p>Access thousands of high-quality models across all categories.</p>
            </div>
            <div className="feature-card glass">
              <Zap className="feature-icon" />
              <h3>Lightning Fast</h3>
              <p>Preview and manipulate models directly in your browser.</p>
            </div>
            <div className="feature-card glass">
              <Globe className="feature-icon" />
              <h3>Global Community</h3>
              <p>Connect with creators and artists from around the world.</p>
            </div>
          </div>
        </section>
      </div>

      <div className="showcase-bg">
        {/* Decorative background element */}
        <div className="glow-sphere"></div>
      </div>
    </div>
  );
};

export default Home;
