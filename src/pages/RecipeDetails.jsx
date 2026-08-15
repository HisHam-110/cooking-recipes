import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Printer, Share2, Timer, Utensils, Check } from 'lucide-react';
import { heroRecipe, recipes } from '../data/recipes';
import RecipeCard from '../components/RecipeCard';
import AdBanner from '../components/AdBanner';
import Newsletter from '../components/Newsletter';

export default function RecipeDetails() {
  const { id } = useParams();

  // Find current recipe or default to Health Japanese Fried Rice / hero recipe
  const recipe = recipes.find(r => r.id === id) || 
                 (id === heroRecipe.id ? heroRecipe : recipes[0]);

  // Ingredients check state
  const [checkedIngredients, setCheckedIngredients] = useState({});

  const toggleIngredient = (key) => {
    setCheckedIngredients(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: recipe.title,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Recipe URL copied to clipboard!');
    }
  };

  // Other recipes for the sidebar (excluding current)
  const sidebarRecipes = recipes.filter(r => r.id !== recipe.id).slice(0, 3);

  // Recommendations for bottom (4 items)
  const recommendedRecipes = recipes.filter(r => r.id !== recipe.id).slice(0, 4);

  const mainIngredients = recipe.ingredients?.main || [
    '4 cups cooked jasmine or sushi rice, chilled',
    '2 tablespoons sesame oil or vegetable oil',
    '2 boneless chicken breasts or firm tofu, cubed',
    '1 bunch fresh green asparagus, trimmed and sliced',
    '2 large eggs, lightly beaten',
    '1/2 cup sweet corn kernels and green peas'
  ];

  const sauceIngredients = recipe.ingredients?.sauce || [
    '3 tablespoons Japanese soy sauce (shoyu)',
    '1 tablespoon mirin (sweet cooking rice wine)',
    '1 teaspoon freshly grated ginger',
    '1 clove garlic, minced',
    '1/2 teaspoon white pepper'
  ];

  const directions = recipe.directions || [
    {
      step: 1,
      title: 'Lorem ipsum dolor sit amet',
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
    },
    {
      step: 2,
      title: 'Lorem ipsum dolor sit amet',
      text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=800&auto=format&fit=crop&q=80'
    },
    {
      step: 3,
      title: 'Lorem ipsum dolor sit amet',
      text: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.'
    }
  ];

  return (
    <div className="recipe-details-page">
      <div className="container">
        {/* Header Title & Author */}
        <section className="recipe-header-section">
          <h1 className="recipe-page-title">{recipe.title}</h1>

          <div className="recipe-meta-bar">
            <div className="recipe-meta-left">
              <div className="recipe-meta-author">
                <img 
                  src={recipe.author?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'} 
                  alt={recipe.author?.name || 'John Smith'} 
                  className="author-avatar" 
                />
                <div>
                  <div className="author-name">{recipe.author?.name || 'John Smith'}</div>
                  <div className="author-date">{recipe.author?.date || '15 March 2022'}</div>
                </div>
              </div>

              <div className="recipe-meta-divider"></div>

              <div className="recipe-meta-group">
                <Timer size={20} />
                <div>
                  <div className="recipe-meta-label">PREP TIME</div>
                  <div className="recipe-meta-val">{recipe.prepTime || '15 Min'}</div>
                </div>
              </div>

              <div className="recipe-meta-divider"></div>

              <div className="recipe-meta-group">
                <Timer size={20} />
                <div>
                  <div className="recipe-meta-label">COOK TIME</div>
                  <div className="recipe-meta-val">{recipe.cookTime || '15 Min'}</div>
                </div>
              </div>

              <div className="recipe-meta-divider"></div>

              <div className="recipe-meta-group">
                <Utensils size={20} />
                <div>
                  <div className="recipe-meta-label">CATEGORY</div>
                  <div className="recipe-meta-val">{recipe.category || 'Chicken'}</div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="recipe-actions">
              <button 
                className="action-circle-btn" 
                onClick={handlePrint}
                title="Print Recipe"
                aria-label="Print Recipe"
              >
                <Printer size={20} />
              </button>
              <button 
                className="action-circle-btn" 
                onClick={handleShare}
                title="Share Recipe"
                aria-label="Share Recipe"
              >
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </section>

        {/* Hero Image & Nutrition Card */}
        <section className="recipe-hero-grid">
          <div className="recipe-main-media">
            <img 
              src={recipe.image} 
              alt={recipe.title} 
              className="recipe-main-img" 
            />
          </div>

          <div className="nutrition-card">
            <h3 className="nutrition-title">Nutrition Information</h3>
            <ul className="nutrition-list">
              <li className="nutrition-item">
                <span className="nutrition-label">Calories</span>
                <span className="nutrition-value">{recipe.nutrition?.calories || '219.9 kcal'}</span>
              </li>
              <li className="nutrition-item">
                <span className="nutrition-label">Total Fat</span>
                <span className="nutrition-value">{recipe.nutrition?.totalFat || '10.7 g'}</span>
              </li>
              <li className="nutrition-item">
                <span className="nutrition-label">Protein</span>
                <span className="nutrition-value">{recipe.nutrition?.protein || '7.9 g'}</span>
              </li>
              <li className="nutrition-item">
                <span className="nutrition-label">Carbohydrate</span>
                <span className="nutrition-value">{recipe.nutrition?.carbohydrate || '22.3 g'}</span>
              </li>
              <li className="nutrition-item">
                <span className="nutrition-label">Cholesterol</span>
                <span className="nutrition-value">{recipe.nutrition?.cholesterol || '37.4 mg'}</span>
              </li>
              <li className="nutrition-item">
                <span className="nutrition-label">Sodium</span>
                <span className="nutrition-value">{recipe.nutrition?.sodium || '120.3 mg'}</span>
              </li>
            </ul>
            <p className="nutrition-footer-text">
              adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </section>

        {/* Main Content Layout with Sidebar */}
        <section className="recipe-content-layout">
          {/* Left Column: Description, Ingredients, Directions */}
          <div className="recipe-main-content">
            <p className="recipe-intro-desc">
              {recipe.description || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'}
            </p>

            <div className="ingredients-section">
              <h2 className="section-subheading">Ingredients</h2>

              <h3 className="ingredients-category-title">For main dish</h3>
              <div className="checklist-group">
                {mainIngredients.map((item, index) => {
                  const key = `main-${index}`;
                  const isChecked = !!checkedIngredients[key];
                  return (
                    <div 
                      key={key} 
                      className={`checklist-item ${isChecked ? 'checked' : ''}`}
                      onClick={() => toggleIngredient(key)}
                    >
                      <div className="custom-checkbox">
                        {isChecked && <Check size={14} />}
                      </div>
                      <span>{item}</span>
                    </div>
                  );
                })}
              </div>

              <h3 className="ingredients-category-title">For the sauce</h3>
              <div className="checklist-group">
                {sauceIngredients.map((item, index) => {
                  const key = `sauce-${index}`;
                  const isChecked = !!checkedIngredients[key];
                  return (
                    <div 
                      key={key} 
                      className={`checklist-item ${isChecked ? 'checked' : ''}`}
                      onClick={() => toggleIngredient(key)}
                    >
                      <div className="custom-checkbox">
                        {isChecked && <Check size={14} />}
                      </div>
                      <span>{item}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Directions Section */}
            <div className="directions-section" style={{ marginTop: '50px' }}>
              <h2 className="section-subheading">Directions</h2>
              <div className="directions-list">
                {directions.map((stepItem, idx) => (
                  <div key={idx} className="direction-step">
                    <div className="step-number">{stepItem.step || idx + 1}</div>
                    <div className="step-content">
                      <h4 className="step-title">
                        {stepItem.step ? `${stepItem.step}. ` : ''}{stepItem.title || 'Lorem ipsum dolor sit amet'}
                      </h4>
                      <p className="step-text">{stepItem.text}</p>
                      {stepItem.image && (
                        <div className="step-img-wrap">
                          <img 
                            src={stepItem.image} 
                            alt={`Step ${stepItem.step}`} 
                            className="step-img" 
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar: Other Recipe & Ad Banner */}
          <aside className="sidebar-sticky">
            <div>
              <h3 className="sidebar-widget-title">Other Recipe</h3>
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
        </section>
      </div>

      {/* Newsletter */}
      <Newsletter />

      {/* You may like these recipe too */}
      <section className="section-spacing">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 className="section-title">You may like these recipe too</h2>
          </div>

          <div className="recipes-grid-4">
            {recommendedRecipes.map((rec) => (
              <RecipeCard key={rec.id} recipe={rec} variant="compact" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
