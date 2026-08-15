import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';
import { recipes } from '../data/recipes';
import AdBanner from '../components/AdBanner';
import Newsletter from '../components/Newsletter';

export default function BlogList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts = blogPosts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.snippet.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sidebarRecipes = recipes.slice(2, 5);

  return (
    <div className="blog-list-page">
      <div className="container">
        {/* Blog Header & Search */}
        <section className="blog-hero">
          <h1 className="section-title">Blog & Article</h1>
          <p className="section-subtitle" style={{ margin: '16px auto 0' }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
          </p>

          <div className="search-box-wrap">
            <input 
              type="text" 
              placeholder="Search article, news or recipe..." 
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="btn-primary" style={{ padding: '12px 28px' }}>
              Search
            </button>
          </div>
        </section>

        {/* Blog Layout with Sidebar */}
        <div className="blog-grid-layout">
          {/* Main List */}
          <div className="blog-cards-list">
            {filteredPosts.map((post) => (
              <article key={post.id} className="blog-item-card">
                <Link to={`/blog/${post.id}`}>
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="blog-item-img"
                    loading="lazy" 
                  />
                </Link>

                <div className="blog-item-content">
                  <Link to={`/blog/${post.id}`}>
                    <h2 className="blog-item-title">{post.title}</h2>
                  </Link>
                  <p className="blog-item-snippet">{post.snippet}</p>

                  <div className="blog-item-footer">
                    <img 
                      src={post.author.avatar} 
                      alt={post.author.name} 
                      className="author-avatar"
                      style={{ width: '40px', height: '40px' }} 
                    />
                    <div>
                      <div className="author-name" style={{ fontSize: '0.9rem' }}>{post.author.name}</div>
                      <div className="author-date" style={{ fontSize: '0.8rem' }}>{post.author.date}</div>
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {filteredPosts.length === 0 && (
              <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: '40px 0' }}>
                No articles matching "{searchQuery}". Try searching for another topic!
              </p>
            )}

            {/* Pagination */}
            <div className="pagination-wrap">
              <button 
                className={`page-btn ${currentPage === 1 ? 'active' : ''}`}
                onClick={() => setCurrentPage(1)}
              >
                1
              </button>
              <button 
                className={`page-btn ${currentPage === 2 ? 'active' : ''}`}
                onClick={() => setCurrentPage(2)}
              >
                2
              </button>
              <button 
                className={`page-btn ${currentPage === 3 ? 'active' : ''}`}
                onClick={() => setCurrentPage(3)}
              >
                3
              </button>
              <span style={{ color: 'var(--color-text-muted)', padding: '0 8px' }}>...</span>
              <button 
                className="page-btn"
                style={{ width: 'auto', padding: '0 20px' }}
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, 3))}
              >
                Next
              </button>
            </div>
          </div>

          {/* Right Sidebar: Tasty Recipes + Ad */}
          <aside className="sidebar-sticky">
            <div>
              <h3 className="sidebar-widget-title">Tasty Recipes</h3>
              <div className="mini-recipe-list">
                {sidebarRecipes.map((sideRecipe) => (
                  <Link 
                    key={sideRecipe.id} 
                    to={`/recipe/${sideRecipe.id}`}
                    className="mini-recipe-card"
                  >
                    <img 
                      src={sideRecipe.image} 
                      alt={sideRecipe.title} 
                      className="mini-recipe-img" 
                    />
                    <div className="mini-recipe-info">
                      <h4 className="mini-recipe-title">{sideRecipe.title}</h4>
                      <span className="mini-recipe-author">By {sideRecipe.author?.name || 'John Smith'}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <AdBanner />
          </aside>
        </div>
      </div>

      <Newsletter />
    </div>
  );
}
