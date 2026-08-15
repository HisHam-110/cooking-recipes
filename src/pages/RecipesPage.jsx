import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { recipes } from '../data/recipes';
import { categories } from '../data/categories';
import RecipeCard from '../components/RecipeCard';
import CategoryCard from '../components/CategoryCard';
import Newsletter from '../components/Newsletter';

export default function RecipesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const cat = searchParams.get('category') || 'all';
    setSelectedCategory(cat);
  }, [searchParams]);

  const handleSelectCategory = (catId) => {
    const newCat = selectedCategory === catId ? 'all' : catId;
    setSelectedCategory(newCat);
    if (newCat === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: newCat });
    }
  };

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          recipe.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                            recipe.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="recipes-page">
      <div className="container">
        {/* Page Header */}
        <section className="section-spacing" style={{ textAlign: 'center', paddingBottom: '20px' }}>
          <h1 className="section-title">All Delicious Recipes</h1>
          <p className="section-subtitle" style={{ margin: '16px auto 0' }}>
            Discover mouthwatering recipes across all dietary preferences, cuisines, and skill levels.
          </p>

          <div className="search-box-wrap">
            <input 
              type="text" 
              placeholder="Search by recipe name or ingredient..." 
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="btn-primary" style={{ padding: '12px 28px' }}>
              <Search size={18} />
              <span>Search</span>
            </button>
          </div>
        </section>

        {/* Categories Bar */}
        <section style={{ marginBottom: '60px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Browse by Category</h3>
            {selectedCategory !== 'all' && (
              <button 
                className="btn-outline" 
                onClick={() => handleSelectCategory('all')}
              >
                Clear Filter
              </button>
            )}
          </div>

          <div className="categories-grid">
            {categories.map((cat) => (
              <CategoryCard 
                key={cat.id} 
                category={cat} 
                isSelected={selectedCategory === cat.id}
                onSelect={handleSelectCategory}
              />
            ))}
          </div>
        </section>

        {/* Recipes Grid */}
        <section className="section-spacing">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>
              {selectedCategory === 'all' ? 'All Recipes' : `${selectedCategory.toUpperCase()} Recipes`} 
              <span style={{ fontSize: '1rem', color: 'var(--color-text-muted)', fontWeight: 500, marginLeft: '12px' }}>
                ({filteredRecipes.length} found)
              </span>
            </h2>
          </div>

          <div className="recipes-grid">
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>

          {filteredRecipes.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--color-text-muted)' }}>
              <h3>No recipes found matching your filter.</h3>
              <p style={{ marginTop: '10px' }}>Try picking a different category or search term.</p>
            </div>
          )}
        </section>
      </div>

      <Newsletter />
    </div>
  );
}
