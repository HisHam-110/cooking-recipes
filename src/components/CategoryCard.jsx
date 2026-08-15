import React from 'react';
import { Link } from 'react-router-dom';

export default function CategoryCard({ category, isSelected = false, onSelect }) {
  const handleClick = (e) => {
    if (onSelect) {
      e.preventDefault();
      onSelect(category.id);
    }
  };

  return (
    <Link 
      to={`/recipes?category=${category.id}`} 
      className={`category-card ${isSelected ? 'selected' : ''}`}
      style={{
        background: category.gradient || category.bgColor
      }}
      onClick={handleClick}
    >
      <div className="category-icon-wrapper">
        <img 
          src={category.imgUrl} 
          alt={category.name} 
          className="category-icon-img" 
        />
      </div>
      <span className="category-name">{category.name}</span>
    </Link>
  );
}
