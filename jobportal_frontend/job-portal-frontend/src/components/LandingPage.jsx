import React from 'react';
import './LandingPage.css';

const LandingPage = ({ onGetStarted, onRegister }) => {
  return (
    <div className="landing-container">
      <nav className="landing-nav">
        <div className="logo-text">JobPortal<span>AI</span></div>
        <div className="nav-btns">
          <button className="nav-link" onClick={onGetStarted}>Sign In</button>
          <button className="nav-btn-primary" onClick={onRegister}>Join Now</button>
        </div>
      </nav>

      <header className="hero-section">
        <div className="hero-content">
          <span className="badge">Next-Gen Recruitment</span>
          <h1>Find Your Dream Job with <span className="highlight">Smart Matching</span></h1>
          <p>
            The only platform that doesn't just show you jobs, but gives you 
            <strong> Smart Career Advice</strong> to help you bridge the skill gap.
          </p>
          <div className="hero-cta">
            <button className="cta-primary" onClick={onGetStarted}>Get Started — It's Free</button>
            <div className="stats">
              <div><strong>500+</strong> Jobs</div>
              <div><strong>10k+</strong> Users</div>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card match-card">
            <div className="match-pct">85% Match</div>
            <p>Your skills match this role!</p>
          </div>
          <div className="floating-card advice-card">
            <p>✨ Learn <strong>React Native</strong> to unlock 5 more jobs</p>
          </div>
        </div>
      </header>
    </div>
  );
};

export default LandingPage;