import React from 'react';
import './Hero.css';
import heroImg from '/assets/Hero.png'
const Hero = () => {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroImg})` }}>
      <div className="hero-panel panel-left zoom-hover-container">
        <div 
          className="hero-background zoom-hover-image"
        ></div>
        <div className="hero-content">
          <h1>WELCOME TO CHUTNEE</h1>
          <div className="hero-buttons">
            <a href="#offer" className="btn btn-teal">VIEW MENU</a>
            <a href="#reserve" className="btn btn-pink">BOOK A TABLE</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;