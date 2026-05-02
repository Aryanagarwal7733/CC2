import React, { useEffect } from 'react';
import './Page.css';

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-container container">
      <div className="page-header text-center">
        <h1 className="page-title">Get in <span className="gradient-text">Touch</span></h1>
        <p className="page-subtitle">Have questions? We're here to help you navigate the world of NFTs.</p>
      </div>

      <div className="contact-layout" style={{ display: 'flex', gap: '60px', marginTop: '60px', flexWrap: 'wrap' }}>
        <div className="contact-info" style={{ flex: '1', minWidth: '300px' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '30px' }}>Contact Information</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '40px', lineHeight: '1.6' }}>
            Whether you're an artist looking to launch your first collection, or a collector with technical questions, our team is ready to assist you.
          </p>
          
          <div className="info-item" style={{ marginBottom: '25px' }}>
            <h4 style={{ fontSize: '18px', marginBottom: '5px' }}>Email Support</h4>
            <p style={{ color: 'var(--accent-pink)' }}>support@nft.me</p>
          </div>
          
          <div className="info-item" style={{ marginBottom: '25px' }}>
            <h4 style={{ fontSize: '18px', marginBottom: '5px' }}>Partnerships</h4>
            <p style={{ color: 'var(--accent-pink)' }}>partners@nft.me</p>
          </div>
          
          <div className="info-item" style={{ marginBottom: '25px' }}>
            <h4 style={{ fontSize: '18px', marginBottom: '5px' }}>Office</h4>
            <p style={{ color: 'var(--text-secondary)' }}>123 Web3 Avenue<br/>Crypto Valley, Metaverse 10101</p>
          </div>
        </div>

        <div className="contact-form glass-panel" style={{ flex: '1.5', minWidth: '300px', padding: '40px', borderRadius: '24px' }}>
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="form-group" style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '10px', color: 'var(--text-secondary)' }}>Your Name</label>
              <input type="text" placeholder="John Doe" style={{ width: '100%', padding: '15px', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.05)', color: 'white', outline: 'none' }} />
            </div>
            
            <div className="form-group" style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '10px', color: 'var(--text-secondary)' }}>Email Address</label>
              <input type="email" placeholder="john@example.com" style={{ width: '100%', padding: '15px', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.05)', color: 'white', outline: 'none' }} />
            </div>
            
            <div className="form-group" style={{ marginBottom: '30px' }}>
              <label style={{ display: 'block', marginBottom: '10px', color: 'var(--text-secondary)' }}>Message</label>
              <textarea rows="5" placeholder="How can we help you?" style={{ width: '100%', padding: '15px', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.05)', color: 'white', outline: 'none', resize: 'vertical' }}></textarea>
            </div>
            
            <button type="submit" className="btn-primary w-100">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
