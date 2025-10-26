import React from 'react';
import './Footer.css';
import { FaInstagram, FaTiktok, FaTripadvisor } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-container">
        <div className="footer-logo">
          <img src="/assets/logo.png" alt="Chutnee Logo" />
        </div>
        
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#about">Our Story</a></li>
            <li><a href="#offer">Menu</a></li>
            <li><a href="#afternoon-tea">Afternoon Tea</a></li>
            <li><a href="#events">Events</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        
        <div className="footer-contact">
          <h4>Get in Touch</h4>
          <p>
            <a href="https://www.google.com/maps/place/124+The+Broadway,+Southall+UB1+1QF,+UK" target="_blank" rel="noopener noreferrer">
              124 THE BROADWAY, SOUTHALL, LONDON, UB1 1QF
            </a>
          </p>
          <p><a href="tel:02085711688">02085711688</a></p>
          <div className="footer-socials">
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="TikTok"><FaTiktok /></a>
            <a href="#" aria-label="TripAdvisor"><FaTripadvisor /></a>
          </div>
        </div>
      </div>
      <div className="footer-copyright">
        <p>COPYRIGHT 2024 © ALL RIGHT RESERVED. DEVELOPED BY FOOOD.AI</p>
      </div>
    </footer>
  );
};

export default Footer;