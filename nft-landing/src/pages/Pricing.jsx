import React, { useEffect } from 'react';
import './Page.css';

const Pricing = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-container container">
      <div className="page-header text-center">
        <h1 className="page-title">Simple <span className="gradient-text">Pricing</span></h1>
        <p className="page-subtitle">No hidden fees. Just transparent pricing for everyone.</p>
      </div>

      <div className="pricing-grid">
        <div className="pricing-card glass-panel text-center">
          <h3>Collector</h3>
          <h2 className="price">Free</h2>
          <p className="price-desc">Perfect for browsing and collecting</p>
          <ul className="pricing-features">
            <li>Browse all collections</li>
            <li>Purchase NFTs with 2.5% fee</li>
            <li>Basic portfolio tracking</li>
            <li>Community access</li>
          </ul>
          <button className="btn-outline w-100">Start Collecting</button>
        </div>

        <div className="pricing-card glass-panel active text-center">
          <div className="popular-badge">Most Popular</div>
          <h3>Creator</h3>
          <h2 className="price">2.0% <span className="small-text">fee</span></h2>
          <p className="price-desc">For active creators and artists</p>
          <ul className="pricing-features">
            <li>Mint up to 100 NFTs/mo</li>
            <li>Set own creator earnings</li>
            <li>Advanced analytics</li>
            <li>Priority support</li>
          </ul>
          <button className="btn-primary w-100">Become a Creator</button>
        </div>

        <div className="pricing-card glass-panel text-center">
          <h3>Pro</h3>
          <h2 className="price">$49<span className="small-text">/mo</span></h2>
          <p className="price-desc">For serious agencies & brands</p>
          <ul className="pricing-features">
            <li>Unlimited minting</li>
            <li>1.5% transaction fee</li>
            <li>Custom storefronts</li>
            <li>24/7 dedicated support</li>
          </ul>
          <button className="btn-outline w-100">Contact Sales</button>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
