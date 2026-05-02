import React from 'react';
import { Link } from 'react-router-dom';
import { FaTwitter, FaDiscord, FaInstagram, FaGithub } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="container footer-content">
        <div className="footer-brand">
          <Link to="/" className="logo">
            <h2>NFT.<span className="gradient-text">me</span></h2>
          </Link>
          <p className="footer-desc">
            The best place to discover, collect, and sell your rare NFTs. Join our community and explore the digital art world.
          </p>
          <div className="social-links">
            <a href="#" className="social-icon"><FaTwitter /></a>
            <a href="#" className="social-icon"><FaDiscord /></a>
            <a href="#" className="social-icon"><FaInstagram /></a>
            <a href="#" className="social-icon"><FaGithub /></a>
          </div>
        </div>

        <div className="footer-links-group">
          <div className="footer-links">
            <h3>Marketplace</h3>
            <ul>
              <li><Link to="/#explore">All NFTs</Link></li>
              <li><Link to="/#explore">Art</Link></li>
              <li><Link to="/#explore">Music</Link></li>
              <li><Link to="/#explore">Domain Names</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>Company</h3>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/features">Features</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} NFT.me. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
