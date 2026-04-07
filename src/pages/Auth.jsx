import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import './Auth.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  return (
    <div className="auth-page">
      <div className="spline-container">
        <iframe 
          title="Sketchfab Model" 
          src="https://sketchfab.com/models/66cdd5caa4b44157b1928bbc626b18c7/embed?autostart=1&internal=1&ui_infos=0&ui_watermark=0" 
          style={{ width: '100%', height: '100%', border: 'none' }} 
          allow="autoplay; fullscreen; vr" 
        ></iframe>
      </div>

      <div className="auth-content">
        <button onClick={() => navigate(-1)} className="btn-back">
          <ArrowLeft size={20} /> Back
        </button>

        <div className="auth-card glass animate-fade-in">
          <h2 className="auth-title">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="auth-subtitle">
            {isLogin ? 'Enter your details to access your account' : 'Join the LuxeVista 3D community'}
          </p>

          <form className="auth-form" onSubmit={(e) => { e.preventDefault(); navigate('/gallery'); }}>
            {!isLogin && (
              <div className="form-group">
                <label>Username</label>
                <input type="text" className="input-glass" placeholder="Your username" required />
              </div>
            )}
            <div className="form-group">
              <label>Email</label>
              <input type="email" className="input-glass" placeholder="name@example.com" required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" className="input-glass" placeholder="••••••••" required />
            </div>

            <button type="submit" className="btn btn-primary btn-full">
              {isLogin ? 'Sign In' : 'Sign Up'}
            </button>
          </form>

          <p className="auth-switch">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span className="auth-switch-link" onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? 'Sign up' : 'Log in'}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
