import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Share2 } from 'lucide-react';
import { FacebookIcon, TwitterIcon, InstagramIcon } from '../components/Icons';
import { blogPosts } from '../data/blogPosts';
import { recipes } from '../data/recipes';
import RecipeCard from '../components/RecipeCard';
import Newsletter from '../components/Newsletter';

export default function BlogPost() {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === id) || blogPosts[1]; // fallback to chef guide

  const relatedRecipes = recipes.slice(0, 4);

  return (
    <div className="blog-post-page">
      <div className="container">
        {/* Article Header */}
        <header className="post-header-center">
          <h1 className="post-title">{post.title}</h1>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img 
                src={post.author.avatar} 
                alt={post.author.name} 
                className="author-avatar"
                style={{ width: '44px', height: '44px' }} 
              />
              <div style={{ textAlign: 'left' }}>
                <div className="author-name">{post.author.name}</div>
                <div className="author-date">{post.author.date}</div>
              </div>
            </div>

            <div style={{ width: '1px', height: '30px', background: 'var(--color-divider)' }}></div>

            <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', fontWeight: '500' }}>
              {post.readingTime || '8 min read'}
            </div>
          </div>
        </header>

        {/* Hero Article Image */}
        <div className="post-hero-img-wrap">
          <img 
            src={post.image} 
            alt={post.title} 
            className="post-hero-img" 
          />
        </div>

        {/* Article Body */}
        <article className="post-body-container">
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: '30px 0 16px', color: 'var(--color-black)' }}>
            What is the biggest misconception that people have about culinary mastery?
          </h2>

          <p style={{ marginBottom: '24px' }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ac ultrices odio. Nulla at congue diam, at dignissim turpis. Ut vehicula sed velit a faucibus. In feugiat vestibulum velit vel pulvinar. Fusce id mollis ex. Praesent feugiat elementum ex ut suscipit.
          </p>

          <p style={{ marginBottom: '24px' }}>
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>

          {/* Stylized Blockquote */}
          <blockquote className="post-quote-box">
            “Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ac ultrices odio. Nulla at congue diam, at dignissim turpis. Ut vehicula sed velit a faucibus.”
          </blockquote>

          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: '40px 0 16px', color: 'var(--color-black)' }}>
            How do you keep passionate about cooking everyday?
          </h2>

          <p style={{ marginBottom: '24px' }}>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.
          </p>

          <div style={{ margin: '30px 0', borderRadius: '16px', overflow: 'hidden' }}>
            <img 
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1000&auto=format&fit=crop&q=80" 
              alt="Culinary kitchen prep" 
              style={{ width: '100%', height: '360px', objectFit: 'cover' }}
            />
          </div>

          <p style={{ marginBottom: '30px' }}>
            Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.
          </p>

          {/* Share article row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '30px 0', borderTop: '1px solid var(--color-divider)', borderBottom: '1px solid var(--color-divider)', marginTop: '50px' }}>
            <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>SHARE THIS ARTICLE:</span>
            <div style={{ display: 'flex', gap: '14px' }}>
              <button className="action-circle-btn" style={{ width: '40px', height: '40px' }} aria-label="Facebook">
                <FacebookIcon size={16} />
              </button>
              <button className="action-circle-btn" style={{ width: '40px', height: '40px' }} aria-label="Twitter">
                <TwitterIcon size={16} />
              </button>
              <button className="action-circle-btn" style={{ width: '40px', height: '40px' }} aria-label="Instagram">
                <InstagramIcon size={16} />
              </button>
            </div>
          </div>
        </article>
      </div>

      {/* Newsletter */}
      <Newsletter />

      {/* Check out the delicious recipe */}
      <section className="section-spacing">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 className="section-title">Check out the delicious recipe</h2>
          </div>

          <div className="recipes-grid-4">
            {relatedRecipes.map((rec) => (
              <RecipeCard key={rec.id} recipe={rec} variant="compact" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
