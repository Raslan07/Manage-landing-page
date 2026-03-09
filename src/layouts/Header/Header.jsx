import React, { useState } from 'react';
import logo from '../../images/logo.svg';
import iconHamburger from '../../images/icon-hamburger.svg';
import iconClose from '../../images/icon-close.svg';
import Button from '../../components/Button/Button';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header container">
      <div className="logo-container">
        <img src={logo} alt="Manage logo" />
      </div>

      {/* Mobile Menu Toggle Button */}
      <button 
        className="mobile-menu-toggle" 
        onClick={toggleMenu} 
        aria-label="Toggle Navigation"
        aria-expanded={isMenuOpen}
      >
        <img src={isMenuOpen ? iconClose : iconHamburger} alt="Menu Icon" />
      </button>

      {/* Navigation Overlay (Mobile) / Default Nav (Desktop) */}
      <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
        <ul className="nav-list">
          <li><a href="#pricing" onClick={() => setIsMenuOpen(false)}>Pricing</a></li>
          <li><a href="#product" onClick={() => setIsMenuOpen(false)}>Product</a></li>
          <li><a href="#about" onClick={() => setIsMenuOpen(false)}>About Us</a></li>
          <li><a href="#careers" onClick={() => setIsMenuOpen(false)}>Careers</a></li>
          <li><a href="#community" onClick={() => setIsMenuOpen(false)}>Community</a></li>
        </ul>
      </nav>

      <div className="header-cta hidden-mobile">
        <Button variant="primary">Get Started</Button>
      </div>

      {/* Overlay backdrop for mobile */}
      {isMenuOpen && <div className="overlay" onClick={toggleMenu}></div>}
    </header>
  );
};

export default Header;
