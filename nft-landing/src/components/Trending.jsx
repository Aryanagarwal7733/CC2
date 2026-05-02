import React from 'react';
import './Trending.css';

const Trending = () => {
  const trendingItems = [
    { id: 1, title: 'Abstract Elements', author: '@creative_mind', price: '0.50 ETH', img: '/hero_nft.png', gridClass: 'item-large' },
    { id: 2, title: 'Cyber Punk', author: '@neon_dreams', price: '0.85 ETH', img: '/auction_nft.png', gridClass: 'item-small' },
    { id: 3, title: 'Fluid Forms', author: '@wave_rider', price: '1.20 ETH', img: '/community_bg.png', gridClass: 'item-medium' },
    { id: 4, title: 'Digital Sphere', author: '@geo_art', price: '0.35 ETH', img: '/auction_nft.png', gridClass: 'item-small' },
    { id: 5, title: 'Neon Pulse', author: '@glow_maker', price: '2.10 ETH', img: '/hero_nft.png', gridClass: 'item-wide' },
  ];

  return (
    <section className="trending-section container" id="explore">
      <div className="section-header">
        <h2 className="section-title">Trending This Week</h2>
        <p className="section-subtitle">Various kinds of artwork categories that are trending this week. Browse through our premium collections.</p>
      </div>

      <div className="trending-grid">
        {trendingItems.map((item) => (
          <div key={item.id} className={`trending-card ${item.gridClass} glass-panel`}>
            <div className="card-img-wrapper">
              <img src={item.img} alt={item.title} />
            </div>
            <div className="card-info">
              <div>
                <h4>{item.title}</h4>
                <p>{item.author}</p>
              </div>
              <div className="card-price">
                <p>Price</p>
                <h4>{item.price}</h4>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Trending;
