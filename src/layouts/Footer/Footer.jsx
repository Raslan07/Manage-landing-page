import React, { useState } from 'react';
import Button from '../../components/Button/Button';
import logo from '../../images/logo.svg';
import iconFacebook from '../../images/icon-facebook.svg';
import iconYoutube from '../../images/icon-youtube.svg';
import iconTwitter from '../../images/icon-twitter.svg';
import iconPinterest from '../../images/icon-pinterest.svg';
import iconInstagram from '../../images/icon-instagram.svg';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // basic email match
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      setError(true);
    } else {
      setError(false);
      setEmail('');
      alert("Subscribed successfully!");
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        {/* Form is conceptually on the right, but grid reorders it */}
        <div className="footer-form-wrapper">
          <form className="footer-form" onSubmit={handleSubmit} noValidate>
            <div className="input-group">
              <input
                type="email"
                placeholder="Updates in your inbox…"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={error ? 'input-error' : ''}
              />
              {error && <span className="error-msg">Please insert a valid email</span>}
            </div>
            <Button variant="primary" type="submit">Go</Button>
          </form>
        </div>

        <div className="footer-links">
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Products</a></li>
            <li><a href="#">About Us</a></li>
          </ul>
          <ul>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Community</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        <div className="footer-branding">
          <div className="footer-logo">
            <img src={logo} alt="Manage logo" className="logo-white" />
          </div>
          <div className="footer-socials">
            <a href="#"><img src={iconFacebook} alt="Facebook" /></a>
            <a href="#"><img src={iconYoutube} alt="YouTube" /></a>
            <a href="#"><img src={iconTwitter} alt="Twitter" /></a>
            <a href="#"><img src={iconPinterest} alt="Pinterest" /></a>
            <a href="#"><img src={iconInstagram} alt="Instagram" /></a>
          </div>
        </div>

        <div className="footer-copyright">
          <p>Copyright 2020. All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
