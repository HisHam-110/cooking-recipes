import React from 'react';
import ChefPromo from '../components/ChefPromo';
import Newsletter from '../components/Newsletter';
import InstagramFeed from '../components/InstagramFeed';

export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="container">
        <section className="section-spacing" style={{ textAlign: 'center', maxWidth: '800px', margin: '60px auto 40px' }}>
          <h1 className="section-title">About Foodieland</h1>
          <p className="section-subtitle" style={{ margin: '20px auto 0', fontSize: '1.15rem' }}>
            We believe cooking at home should be joyful, accessible, and delicious for everyone. Our mission is to empower home cooks with foolproof, restaurant-quality recipes.
          </p>
        </section>
      </div>

      <ChefPromo />

      <div className="container">
        <section style={{ maxWidth: '840px', margin: '0 auto 80px', lineHeight: '1.8', color: '#333333', fontSize: '1.1rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '20px', color: 'var(--color-black)' }}>
            Our Story & Philosophy
          </h2>
          <p style={{ marginBottom: '20px' }}>
            Founded in 2022 by a passionate team of culinary enthusiasts and chefs, Foodieland has grown into a vibrant global community of food lovers. We meticulously test every recipe to guarantee that anyone—from complete beginners to seasoned cooks—can achieve perfection in their own kitchen.
          </p>
          <p style={{ marginBottom: '20px' }}>
            From fast 15-minute weeknight dinners to showstopping holiday roasts and delicate pastries, every guide is written with clarity, precision, and culinary care.
          </p>
        </section>
      </div>

      <InstagramFeed />
      <Newsletter />
    </div>
  );
}
