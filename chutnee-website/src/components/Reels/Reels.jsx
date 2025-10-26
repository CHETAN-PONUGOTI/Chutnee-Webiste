import React from 'react';
import './Reels.css';
import { FaPlay } from 'react-icons/fa';

const reels = [
  { img: '/assets/reels-1.jpg', alt: 'Chutnee drinks' },
  { img: '/assets/reels-2.jpg', alt: 'Pani Poori' },
  { img: '/assets/reels-3.jpg', alt: 'Chaat' },
  { img: '/assets/reels-4.jpg', alt: 'Chutneys' },
];

const Reels = () => {
  return (
    <section className="reels-section">
      <div className="container">
        <h2>WATCH OUR REELS</h2>
        <p className="reels-subtitle">
          Get a taste of what everyone's talking about. These are the Chutnée
          favorites our guests keep coming back for.
        </p>
        <div className="reels-grid">
          {reels.map((reel, index) => (
            <div className="reel-item zoom-hover-container" key={index}>
              <img src={reel.img} alt={reel.alt} className="zoom-hover-image" />
              <div className="reel-overlay">
                <FaPlay className="reel-play-icon" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reels;