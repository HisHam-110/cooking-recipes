import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Timer, Utensils } from 'lucide-react';

export default function RecipeCard({ recipe, variant = 'standard' }) {
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    const savedFavs = JSON.parse(localStorage.getItem('foodieland_favorites') || '[]');
    setIsFavorited(savedFavs.includes(recipe.id) || recipe.isFavorite);
  }, [recipe.id, recipe.isFavorite]);

  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const savedFavs = JSON.parse(localStorage.getItem('foodieland_favorites') || '[]');
    let updatedFavs;
    if (savedFavs.includes(recipe.id)) {
      updatedFavs = savedFavs.filter(id => id !== recipe.id);
      setIsFavorited(false);
    } else {
      updatedFavs = [...savedFavs, recipe.id];
      setIsFavorited(true);
    }
    localStorage.setItem('foodieland_favorites', JSON.stringify(updatedFavs));
  };

  return (
    <div className={`recipe-card ${variant === 'compact' ? 'recipe-card-compact' : ''}`}>
      <div className="recipe-image-container">
        <Link to={`/recipe/${recipe.id}`}>
          <img 
            src={recipe.image} 
            alt={recipe.title} 
            className="recipe-card-img"
            loading="lazy" 
          />
        </Link>
        <button 
          className={`favorite-btn ${isFavorited ? 'favorited' : ''}`}
          onClick={toggleFavorite}
          aria-label={isFavorited ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart size={20} fill={isFavorited ? "#FF642F" : "none"} color={isFavorited ? "#FF642F" : "#DBE2E5"} />
        </button>
      </div>

      <div className="recipe-card-content">
        <Link to={`/recipe/${recipe.id}`}>
          <h3 className="recipe-card-title">{recipe.title}</h3>
        </Link>

        <div className="recipe-card-footer">
          <div className="recipe-meta-item">
            <Timer size={18} />
            <span>{recipe.time || '30 Minutes'}</span>
          </div>
          <div className="recipe-meta-item">
            <Utensils size={18} />
            <span>{recipe.category}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
