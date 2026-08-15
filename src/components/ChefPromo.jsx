import React from 'react';
import { Link } from 'react-router-dom';

export default function ChefPromo() {
  return (
    <section className="chef-promo-section">
      <div className="container">
        <div className="chef-promo-container">
          <div className="chef-promo-content">
            <h2 className="chef-promo-title">
              Everyone can be a<br />chef in their own kitchen
            </h2>
            <p className="chef-promo-desc">
              Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim
            </p>
            <Link to="/about" className="btn-primary" style={{ alignSelf: 'flex-start' }}>
              Learn More
            </Link>
          </div>

          <div className="chef-promo-image-wrap">
            <div className="chef-promo-bg-shape"></div>
            <img 
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&auto=format&fit=crop&q=80" 
              alt="Professional smiling chef in uniform" 
              className="chef-promo-img" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
