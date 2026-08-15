import React from 'react';
import { Heart, MessageCircle, Send, Bookmark } from 'lucide-react';
import { InstagramIcon } from './Icons';
import { instagramPosts } from '../data/instagramPosts';

export default function InstagramFeed() {
  return (
    <section className="instagram-section">
      <div className="container">
        <div className="instagram-header">
          <h2 className="instagram-title">Check out @foodieland on Instagram</h2>
          <p className="instagram-subtitle">
            Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim
          </p>
        </div>

        <div className="instagram-grid">
          {instagramPosts.map((post) => (
            <div key={post.id} className="instagram-card">
              <div className="instagram-card-header">
                <div className="instagram-user-info">
                  <div className="instagram-avatar">F</div>
                  <div>
                    <div className="instagram-user-name">{post.user}</div>
                    <div className="instagram-user-location">{post.location}</div>
                  </div>
                </div>
                <span style={{ color: 'var(--color-text-muted)', fontSize: '1.2rem', cursor: 'pointer' }}>•••</span>
              </div>

              <div className="instagram-card-img-wrap">
                <img 
                  src={post.image} 
                  alt={post.caption} 
                  className="instagram-card-img" 
                  loading="lazy"
                />
              </div>

              <div className="instagram-card-body">
                <div className="instagram-actions">
                  <div className="instagram-actions-left">
                    <Heart size={18} style={{ cursor: 'pointer' }} />
                    <MessageCircle size={18} style={{ cursor: 'pointer' }} />
                    <Send size={18} style={{ cursor: 'pointer' }} />
                  </div>
                  <Bookmark size={18} style={{ cursor: 'pointer' }} />
                </div>

                <div className="instagram-likes">
                  Liked by <strong>craig_love</strong> and <strong>{post.likes} others</strong>
                </div>

                <p className="instagram-caption">
                  <strong>Foodieland.</strong> {post.caption}
                </p>

                <div className="instagram-date">{post.date}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="instagram-footer-cta">
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-primary"
          >
            <span>Visit Our Instagram</span>
            <InstagramIcon size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
