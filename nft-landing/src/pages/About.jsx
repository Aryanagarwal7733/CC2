import React, { useEffect } from 'react';
import './Page.css';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-container container">
      <div className="page-header text-center">
        <h1 className="page-title">About <span className="gradient-text">NFT.me</span></h1>
        <p className="page-subtitle">We are building the open digital economy.</p>
      </div>
      
      <div className="about-content">
        <div className="about-image glass-panel">
          <img src="/hero_nft.png" alt="About Us" className="full-width-img" />
        </div>
        
        <div className="about-text">
          <h2>Our Mission</h2>
          <p>
            At NFT.me, we believe in the power of true digital ownership. Our mission is to accelerate the world's transition to digital assets by providing a seamless, secure, and intuitive platform for creators and collectors alike.
          </p>
          <p>
            Founded in 2024, we've rapidly grown into one of the most trusted names in the NFT space, prioritizing user experience, cutting-edge technology, and community-driven development.
          </p>
          
          <div className="stats-grid mt-40">
            <div className="stat-box glass-panel text-center">
              <h3>$2B+</h3>
              <p>Trading Volume</p>
            </div>
            <div className="stat-box glass-panel text-center">
              <h3>2M+</h3>
              <p>Active Users</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
