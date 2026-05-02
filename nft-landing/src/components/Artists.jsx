import React from 'react';
import './Artists.css';

const Artists = () => {
  const artists = [
    { id: 1, name: 'Patrizia Dane', handle: '@patrizia', color: 'linear-gradient(45deg, #FF9A9E 0%, #FECFEF 99%, #FECFEF 100%)' },
    { id: 2, name: 'Sebastian', handle: '@sebast', color: 'linear-gradient(120deg, #a1c4fd 0%, #c2e9fb 100%)' },
    { id: 3, name: 'Javier Miranda', handle: '@jmiranda', color: 'linear-gradient(to right, #4facfe 0%, #00f2fe 100%)' },
    { id: 4, name: 'Erica Butler', handle: '@erica_b', color: 'linear-gradient(to right, #fa709a 0%, #fee140 100%)' }
  ];

  return (
    <section className="artists-section container" id="artists">
      <h2 className="section-title text-center">Popular Artists</h2>
      
      <div className="artists-container">
        {artists.map((artist) => (
          <div key={artist.id} className="artist-card">
            <div className="artist-avatar-large" style={{ background: artist.color }}></div>
            <h4>{artist.name}</h4>
            <p>{artist.handle}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Artists;
