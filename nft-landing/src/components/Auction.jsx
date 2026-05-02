import React, { useState, useEffect } from 'react';
import './Auction.css';

const Auction = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 45,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            }
          }
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="auction-section container" id="auction">
      <div className="auction-layout">
        <div className="auction-image-container">
          <img src="/auction_nft.png" alt="Astronaut NFT" className="auction-img" />
        </div>
        
        <div className="auction-details">
          <h2 className="section-title">Bitcoin Art Work</h2>
          <div className="auction-artist">
            <div className="artist-avatar gradient-bg"></div>
            <div>
              <p className="artist-label">Creator</p>
              <h4>@space_walker</h4>
            </div>
          </div>

          <div className="auction-bid-box glass-panel">
            <div className="bid-current">
              <p>Current Bid</p>
              <h3>1.09 ETH</h3>
              <p className="usd-val">$2,450.50</p>
            </div>
            <div className="bid-timer">
              <p>Auction ending in</p>
              <div className="countdown">
                <div className="time-block">
                  <h4>{String(timeLeft.hours).padStart(2, '0')}</h4>
                  <span>Hrs</span>
                </div>
                <div className="time-block">
                  <h4>{String(timeLeft.minutes).padStart(2, '0')}</h4>
                  <span>Mins</span>
                </div>
                <div className="time-block">
                  <h4>{String(timeLeft.seconds).padStart(2, '0')}</h4>
                  <span>Secs</span>
                </div>
              </div>
            </div>
          </div>

          <button className="btn-primary btn-large">Place a bid</button>
        </div>
      </div>
    </section>
  );
};

export default Auction;
