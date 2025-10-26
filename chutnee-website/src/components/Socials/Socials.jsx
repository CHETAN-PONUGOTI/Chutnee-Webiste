import React from 'react';
import './Socials.css';

const Socials = () => {
  return (
    <section className="socials-section">
      <div className="container">
        <h2>STAY CONNECTED & SHARE<br/>YOUR EXPERIENCE WITH US!</h2>
        <div className="socials-grid">
          <div className="social-card zoom-hover-container">
            <img src="/assets/social-tiktok.jpg" alt="TikTok" className="zoom-hover-image" />
            <span className="social-platform">TIKTOK</span>
          </div>
          <div className="social-card zoom-hover-container">
            <img src="/assets/social-ig.jpg" alt="Instagram" className="zoom-hover-image" />
            <span className="social-platform">IG</span>
          </div>
          <div className="social-card zoom-hover-container">
            <img src="/assets/social-snap.jpg" alt="Snapchat" className="zoom-hover-image" />
            <span className="social-platform">SNAP</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Socials;