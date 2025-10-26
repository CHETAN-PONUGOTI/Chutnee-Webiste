import React from 'react';
import './Reserve.css';

const Reserve = () => {
  return (
    <section id="reserve" className="reserve-section zoom-hover-container">
      <div 
        className="reserve-background zoom-hover-image"
        style={{ backgroundImage: 'url(/assets/reserve-bg.jpg)' }}
      ></div>
      <div className="reserve-overlay"></div>
      <div className="container reserve-content">
        <h2>RESERVE YOUR TABLE AT CHUTNÉE</h2>
        <p>
          Whether you're planning a cozy breakfast, a family dinner, or
          a stylish catch-up with friends — we've got the perfect seat
          waiting for you.
        </p>
        <a href="#book" className="btn btn-pink">BOOK A TABLE</a>
      </div>
    </section>
  );
};

export default Reserve;