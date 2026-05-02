import React, { useEffect } from 'react';
import './Page.css';

const Features = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-container container">
      <div className="page-header text-center">
        <h1 className="page-title">Platform <span className="gradient-text">Features</span></h1>
        <p className="page-subtitle">Everything you need to buy, sell, and discover exclusive digital assets.</p>
      </div>

      <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
        <div className="feature-card glass-panel" style={{ padding: '40px' }}>
          <div className="feature-icon" style={{ fontSize: '40px', marginBottom: '20px' }}>⚡</div>
          <h3 style={{ fontSize: '24px', marginBottom: '15px' }}>Lightning Fast</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            Experience near-instant transactions with our optimized smart contracts and layer-2 scaling solutions.
          </p>
        </div>

        <div className="feature-card glass-panel" style={{ padding: '40px' }}>
          <div className="feature-icon" style={{ fontSize: '40px', marginBottom: '20px' }}>🛡️</div>
          <h3 style={{ fontSize: '24px', marginBottom: '15px' }}>Secure Trading</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            Your assets are protected by industry-leading security protocols. Trade with complete peace of mind.
          </p>
        </div>

        <div className="feature-card glass-panel" style={{ padding: '40px' }}>
          <div className="feature-icon" style={{ fontSize: '40px', marginBottom: '20px' }}>🎨</div>
          <h3 style={{ fontSize: '24px', marginBottom: '15px' }}>Creator Tools</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            Advanced minting options, royalties management, and custom storefronts for professional artists.
          </p>
        </div>

        <div className="feature-card glass-panel" style={{ padding: '40px' }}>
          <div className="feature-icon" style={{ fontSize: '40px', marginBottom: '20px' }}>📊</div>
          <h3 style={{ fontSize: '24px', marginBottom: '15px' }}>Rich Analytics</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            Track floor prices, trading volumes, and historical data with our comprehensive dashboard.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Features;
