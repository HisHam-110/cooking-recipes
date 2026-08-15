import React from 'react';

export default function AdBanner() {
  return (
    <div className="ad-banner-card">
      <h3 className="ad-banner-title">
        Don’t forget to eat healthy food
      </h3>
      <div className="ad-banner-img-wrap">
        <img 
          src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&auto=format&fit=crop&q=80" 
          alt="Fresh healthy salad and veggies" 
          className="ad-banner-img" 
        />
      </div>
      <span className="ad-banner-link">www.foodieland.com</span>
    </div>
  );
}
