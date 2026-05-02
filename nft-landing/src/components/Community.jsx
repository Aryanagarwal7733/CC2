import React from 'react';
import './Community.css';

const Community = () => {
  return (
    <section className="community-section container" id="community">
      <div className="community-card" style={{ backgroundImage: 'url(/community_bg.png)' }}>
        <div className="community-content">
          <h2>Join The Community And Get The Best NFT Collection</h2>
          <p>Connect with other artists and collectors. Participate in exclusive drops and events.</p>
          <button className="btn-primary btn-large">Join Community</button>
        </div>
      </div>
    </section>
  );
};

export default Community;
