import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Timer, Utensils, Flame, Sparkles } from 'lucide-react';
import { heroRecipe, recipes } from '../data/recipes';
import { categories } from '../data/categories';
import RecipeCard from '../components/RecipeCard';
import CategoryCard from '../components/CategoryCard';
import AdBanner from '../components/AdBanner';
import ChefPromo from '../components/ChefPromo';
import InstagramFeed from '../components/InstagramFeed';
import Newsletter from '../components/Newsletter';

export default function Home() {
  // First section recipes (8 items + 1 Ad Banner)
  const simpleRecipesFirstHalf = recipes.slice(0, 5);
  const simpleRecipesSecondHalf = recipes.slice(5, 8);

  // Second section recipes (8 items)
  const deliciousRecipes = recipes.slice(8, 16).length >= 8 
    ? recipes.slice(8, 16) 
    : [...recipes.slice(8), ...recipes.slice(0, 8 - (recipes.length - 8))];

  return (
    <div className="home-page">
      {/* 1. Hero Featured Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-card">
            <div className="hero-content">
              <div>
                <div className="hero-badge">
                  <Flame size={18} color="#FF642F" fill="#FF642F" />
                  <span>Hot Recipes</span>
                </div>

                <h1 className="hero-title">{heroRecipe.title}</h1>
                <p className="hero-description">{heroRecipe.description}</p>

                <div className="hero-meta-tags">
                  <div className="meta-tag">
                    <Timer size={16} />
                    <span>{heroRecipe.time}</span>
                  </div>
                  <div className="meta-tag">
                    <Utensils size={16} />
                    <span>{heroRecipe.category}</span>
                  </div>
                </div>
              </div>

              <div className="hero-footer">
                <div className="hero-author">
                  <img 
                    src={heroRecipe.author.avatar} 
                    alt={heroRecipe.author.name} 
                    className="author-avatar" 
                  />
                  <div>
                    <div className="author-name">{heroRecipe.author.name}</div>
                    <div className="author-date">{heroRecipe.author.date}</div>
                  </div>
                </div>

                <Link to={`/recipe/${heroRecipe.id}`} className="btn-primary">
                  <span>View Recipes</span>
                  <Play size={16} fill="#FFFFFF" />
                </Link>
              </div>
            </div>

            <div className="hero-media-wrapper">
              <img 
                src={heroRecipe.image} 
                alt={heroRecipe.title} 
                className="hero-image" 
              />
              <div className="hand-picked-badge">
                <Sparkles className="badge-star" size={20} />
                <span className="badge-text-main">HAND PICKED RECIPES</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Categories Section */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Categories</h2>
            <Link to="/recipes" className="btn-secondary">
              View All Categories
            </Link>
          </div>

          <div className="categories-grid">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Simple and Tasty Recipes */}
      <section className="simple-recipes-section section-spacing">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 className="section-title">Simple and tasty recipes</h2>
            <p className="section-subtitle" style={{ margin: '16px auto 0' }}>
              Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim
            </p>
          </div>

          <div className="recipes-grid">
            {simpleRecipesFirstHalf.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
            
            {/* 6th Slot Ad Banner */}
            <AdBanner />

            {simpleRecipesSecondHalf.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Chef Feature Promo */}
      <ChefPromo />

      {/* 5. Instagram Feed Section */}
      <InstagramFeed />

      {/* 6. Try this delicious recipe section */}
      <section className="delicious-recipes-section section-spacing">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                Try this delicious recipe<br />to make your day
              </h2>
            </div>
            <p className="section-subtitle" style={{ margin: 0 }}>
              Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          <div className="recipes-grid-4">
            {deliciousRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} variant="compact" />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Newsletter Section */}
      <Newsletter />
    </div>
  );
}
