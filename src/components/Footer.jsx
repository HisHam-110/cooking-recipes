import React from 'react';
import { Link } from 'react-router-dom';
import { FacebookIcon, TwitterIcon, InstagramIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="logo">
              Foodieland<span className="logo-dot">.</span>
            </Link>
            <p className="footer-desc">
              Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore.
            </p>
          </div>

          <ul className="footer-nav">
            <li>
              <Link to="/recipes" className="footer-nav-link">Recipes</Link>
            </li>
            <li>
              <Link to="/blog" className="footer-nav-link">Blog</Link>
            </li>
            <li>
              <Link to="/contact" className="footer-nav-link">Contact</Link>
            </li>
            <li>
              <Link to="/about" className="footer-nav-link">About us</Link>
            </li>
          </ul>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            © 2020 Flowbase. Powered by <strong>Webflow</strong>
          </div>

          <div className="footer-socials">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Facebook">
              <FacebookIcon size={18} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Twitter">
              <TwitterIcon size={18} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Instagram">
              <InstagramIcon size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
