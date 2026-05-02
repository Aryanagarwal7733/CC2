import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section container" id="home">
      <div className="hero-content">
        <h1 className="hero-title">
          Discover Rare Collections Of Art & <span className="gradient-text">NFT's</span>
        </h1>
        <p className="hero-subtitle">
          The world's first and largest digital marketplace for crypto collectibles and non-fungible tokens (NFTs). Buy, sell, and discover exclusive digital assets.
        </p>
        
        <div className="hero-actions">
          <button className="btn-primary">Connect Wallet</button>
          <button className="btn-outline">Create NFT</button>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <h3>32k+</h3>
            <p>Artwork</p>
          </div>
          <div className="stat-item">
            <h3>20k+</h3>
            <p>Auction</p>
          </div>
          <div className="stat-item">
            <h3>10k+</h3>
            <p>Artists</p>
          </div>
        </div>
      </div>

      <div className="hero-image-wrapper">
        <div className="hero-card glass-panel">
          <div className="hero-card-image">
            <img src="/hero_nft.png" alt="Abstract NFT Art" />
          </div>
          <div className="hero-card-info">
            <div className="artist-info">
              <div className="artist-avatar gradient-bg"></div>
              <div>
                <h4>Abstract Color</h4>
                <p>@johndoe</p>
              </div>
            </div>
            <div className="bid-info">
              <p>Current Bid</p>
              <h4>2.45 ETH</h4>
            </div>
          </div>
          <button className="btn-primary w-100 mt-15">Place a bid</button>
        </div>
        
        {/* Decorative elements */}
        <div className="blur-circle purple"></div>
        <div className="blur-circle blue"></div>
      </div>
    </section>
  );
};

export default Hero;
