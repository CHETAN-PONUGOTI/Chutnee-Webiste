import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { FaBars, FaTimes, FaInstagram, FaTiktok } from 'react-icons/fa';

const Navbar = () => {
  const [isPastHero, setIsPastHero] = useState(false);
  const [isNavbarHidden, setIsNavbarHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // 1. Check if we are past the hero section (e.g., scrolled more than 100px)
      setIsPastHero(currentScrollY > 100);

      // 2. Check scroll direction to hide/show
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling Down & past hero
        setIsNavbarHidden(true);
      } else {
        // Scrolling Up or at the top
        setIsNavbarHidden(false);
      }
      
      // 3. Update last scroll position
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Dynamic class names based on state
  const navbarClasses = `
    navbar 
    ${isPastHero ? 'past-hero' : ''} 
    ${isNavbarHidden ? 'hidden' : ''}
  `;

  return (
    <header className={navbarClasses}>
      <div className="navbar-top-bar container">
        <div className="top-bar-contact">
          <span><a href="https://www.google.com/maps/place/124+The+Broadway,+Southall+UB1+1QF,+UK" target="_blank" rel="noopener noreferrer">124 THE BROADWAY, SOUTHALL, LONDON, UB1 1QF</a></span>
          <span><a href="tel:02085711688">02085711688</a></span>
        </div>
        <div className="top-bar-socials">
          <a href="#" aria-label="Instagram"><FaInstagram /></a>
          <a href="#" aria-label="TikTok"><FaTiktok /></a>
        </div>
      </div>
      
      <nav className="navbar-main container">
        <div className="navbar-logo">
          <a href="/">
            <img className="logo" src="/assets/Logo.png" alt="Chutnee Logo" />
          </a>
        </div>
        <ul className={`navbar-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <li><a href="#about" onClick={toggleMobileMenu}>Our Story</a></li>
          <li><a href="#offer" onClick={toggleMobileMenu}>Menu</a></li>
          <li><a href="#afternoon-tea" onClick={toggleMobileMenu}>Afternoon Tea</a></li>
          <li><a href="#events" onClick={toggleMobileMenu}>Events</a></li>
          <li><a href="#family" onClick={toggleMobileMenu}>Chutnee Family</a></li>
          <li><a href="#contact" onClick={toggleMobileMenu}>Contact</a></li>
        </ul>
        <div className="navbar-actions">
          <a href="#reserve" className="btn btn-pink reservation-btn">RESERVATION</a>
          <button className="hamburger-btn" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;