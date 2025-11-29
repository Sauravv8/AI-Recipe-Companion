import React, { useState } from 'react';
import { Search, Filter, Clock, Users, Flame, Star } from 'lucide-react';
import { Recipe } from '../types/Recipe';
import { RecipeCard } from '../components/RecipeCard';

const mockRecipes: Recipe[] = [
  {
    id: '1',
    name: 'Egg Fried Rice',
    description: 'Simple and delicious fried rice with eggs',
    image: 'https://images.pexels.com/photos/725994/pexels-photo-725994.jpeg',
    prepTime: 5,
    cookTime: 15,
    servings: 2,
    difficulty: 'Easy',
    rating: 4.5,
    calories: 320,
    ingredients: ['rice', 'eggs', 'onion', 'garlic', 'soy sauce', 'oil', 'salt'],
    instructions: ['Heat oil', 'Add vegetables', 'Scramble eggs', 'Mix with rice'],
    tags: ['Quick', 'Asian'],
    equipment: ['Pan'],
    nutritionInfo: { protein: 12, carbs: 45, fat: 8, fiber: 2 },
  },
  {
    id: '2',
    name: 'Tomato Pasta',
    description: 'Classic pasta with fresh tomato sauce',
    image: 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg',
    prepTime: 10,
    cookTime: 20,
    servings: 3,
    difficulty: 'Easy',
    rating: 4.2,
    calories: 280,
    ingredients: ['pasta', 'tomato', 'garlic', 'olive oil', 'basil'],
    instructions: ['Boil pasta', 'Cook sauce', 'Mix together'],
    tags: ['Italian', 'Vegetarian'],
    equipment: ['Pot', 'Pan'],
    nutritionInfo: { protein: 10, carbs: 52, fat: 6, fiber: 4 },
  },
];

export const Recipes: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('rating');
  const [filterDifficulty, setFilterDifficulty] = useState('all');

  const filteredRecipes = mockRecipes
    .filter(recipe =>
      recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filterDifficulty === 'all' || recipe.difficulty === filterDifficulty)
    )
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'time') return (a.prepTime + a.cookTime) - (b.prepTime + b.cookTime);
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Recipes</h1>
          <p className="text-gray-600">Browse our collection of delicious recipes</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-4 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search recipes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="rating">Sort by Rating</option>
              <option value="time">Sort by Time</option>
            </select>
          </div>

          <div className="flex gap-2 flex-wrap">
            {['all', 'Easy', 'Medium', 'Hard'].map(diff => (
              <button
                key={diff}
                onClick={() => setFilterDifficulty(diff)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filterDifficulty === diff
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        {/* Recipe Grid */}
        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Flame className="text-gray-400 mx-auto mb-4" size={48} />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No recipes found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};