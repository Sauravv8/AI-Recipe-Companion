import React, { useState } from 'react';
import { Camera, Mic, Plus, Clock, ChefHat, Sparkles, TrendingUp, Users, Calendar, Package } from 'lucide-react';
import { IngredientInput } from '../components/IngredientInput';
import { RecipeCard } from '../components/RecipeCard';
import { QuickFilters } from '../components/QuickFilters';
import { useRecipes } from '../hooks/useRecipes';
import { usePantryContext } from '../contexts/PantryContext';

export const Home: React.FC = () => {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const { suggestedRecipes, loading } = useRecipes(ingredients, selectedFilter);
  const { getExpiringItems } = usePantryContext();

  const expiringItems = getExpiringItems();

  const handleAddIngredient = (ingredient: string) => {
    if (!ingredients.includes(ingredient.toLowerCase())) {
      setIngredients([...ingredients, ingredient.toLowerCase()]);
    }
  };

  const handleRemoveIngredient = (ingredient: string) => {
    setIngredients(ingredients.filter(i => i !== ingredient));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-orange-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome back, Alex! 👋
              </h1>
              <p className="text-gray-600">Ready to cook something delicious today?</p>
            </div>
            <div className="bg-gradient-to-r from-emerald-100 to-orange-100 p-4 rounded-2xl">
              <Sparkles className="text-emerald-600" size={24} />
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Recipes Tried</p>
                  <p className="text-2xl font-bold text-gray-900">23</p>
                </div>
                <div className="bg-emerald-100 p-3 rounded-xl">
                  <ChefHat className="text-emerald-600" size={20} />
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Pantry Items</p>
                  <p className="text-2xl font-bold text-gray-900">12</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-xl">
                  <Package className="text-blue-600" size={20} />
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Meals Planned</p>
                  <p className="text-2xl font-bold text-gray-900">8</p>
                </div>
                <div className="bg-purple-100 p-3 rounded-xl">
                  <Calendar className="text-purple-600" size={20} />
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Community Rank</p>
                  <p className="text-2xl font-bold text-gray-900">#47</p>
                </div>
                <div className="bg-orange-100 p-3 rounded-xl">
                  <TrendingUp className="text-orange-600" size={20} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Ingredient Input Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">What's in your kitchen?</h2>
              <IngredientInput
                ingredients={ingredients}
                onAdd={handleAddIngredient}
                onRemove={handleRemoveIngredient}
              />
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl hover:shadow-md transition-all duration-200 group">
                  <div className="bg-blue-600 p-3 rounded-xl group-hover:scale-110 transition-transform">
                    <Camera className="text-white" size={20} />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-900">Scan Ingredients</h3>
                    <p className="text-sm text-gray-600">Upload photo to detect</p>
                  </div>
                </button>
                
                <button className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl hover:shadow-md transition-all duration-200 group">
                  <div className="bg-purple-600 p-3 rounded-xl group-hover:scale-110 transition-transform">
                    <Mic className="text-white" size={20} />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-900">Voice Input</h3>
                    <p className="text-sm text-gray-600">Tell us what you have</p>
                  </div>
                </button>
                
                <button className="flex items-center gap-4 p-4 bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-xl hover:shadow-md transition-all duration-200 group">
                  <div className="bg-emerald-600 p-3 rounded-xl group-hover:scale-110 transition-transform">
                    <Plus className="text-white" size={20} />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-900">Add Recipe</h3>
                    <p className="text-sm text-gray-600">Share your creation</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Quick Filters */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Filter Recipes</h2>
              <QuickFilters
                selectedFilter={selectedFilter}
                onFilterChange={setSelectedFilter}
              />
            </div>

            {/* Recipe Suggestions */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  {ingredients.length > 0 ? 'Recipe Suggestions' : 'Popular Recipes'}
                </h2>
                {ingredients.length > 0 && (
                  <span className="text-sm text-emerald-600 bg-emerald-100 px-4 py-2 rounded-full font-medium">
                    {suggestedRecipes.length} matches
                  </span>
                )}
              </div>

              {loading && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="animate-pulse">
                      <div className="h-48 bg-gray-200 rounded-xl mb-4"></div>
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                    </div>
                  ))}
                </div>
              )}

              {!loading && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {suggestedRecipes.slice(0, 4).map(recipe => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                  ))}
                </div>
              )}

              {!loading && suggestedRecipes.length === 0 && ingredients.length > 0 && (
                <div className="text-center py-12">
                  <div className="bg-gray-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <ChefHat className="text-gray-400" size={24} />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No recipes found</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Try adding more ingredients or check our community recipes
                  </p>
                  <button className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-emerald-700 transition-colors">
                    Browse All Recipes
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Expiring Items Alert */}
            {expiringItems.length > 0 && (
              <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-2xl p-6">
                <h3 className="font-bold text-orange-800 mb-2 flex items-center gap-2">
                  <Clock className="text-orange-600" size={20} />
                  Items Expiring Soon
                </h3>
                <p className="text-sm text-orange-700 mb-4">
                  {expiringItems.length} item{expiringItems.length !== 1 ? 's' : ''} expiring in the next 3 days
                </p>
                <div className="space-y-2">
                  {expiringItems.slice(0, 3).map(item => (
                    <div key={item.id} className="bg-white/80 rounded-lg p-3 text-sm">
                      <span className="font-medium text-gray-900 capitalize">{item.name}</span>
                      <span className="text-orange-600 ml-2">
                        expires {new Date(item.expiryDate!).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Today's Meal Plan */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Calendar className="text-emerald-600" size={20} />
                Today's Meals
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div>
                    <p className="font-medium text-gray-900">Breakfast</p>
                    <p className="text-sm text-gray-600">Scrambled Eggs & Toast</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <div>
                    <p className="font-medium text-gray-900">Lunch</p>
                    <p className="text-sm text-gray-600">Tomato Pasta</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <div>
                    <p className="font-medium text-gray-900">Dinner</p>
                    <p className="text-sm text-gray-600">Not planned yet</p>
                  </div>
                </div>
              </div>
              <button className="w-full mt-4 bg-emerald-50 text-emerald-600 py-2 rounded-lg font-medium hover:bg-emerald-100 transition-colors">
                View Full Plan
              </button>
            </div>

            {/* Community Highlights */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Users className="text-blue-600" size={20} />
                Community Highlights
              </h3>
              <div className="space-y-4">
                <div className="border-l-4 border-emerald-500 pl-4">
                  <p className="font-medium text-gray-900">Recipe of the Day</p>
                  <p className="text-sm text-gray-600">Maggi Masala Hack by Rahul</p>
                  <p className="text-xs text-emerald-600">234 likes</p>
                </div>
                <div className="border-l-4 border-blue-500 pl-4">
                  <p className="font-medium text-gray-900">Trending Now</p>
                  <p className="text-sm text-gray-600">5-Minute Breakfast Ideas</p>
                  <p className="text-xs text-blue-600">+15 new recipes</p>
                </div>
              </div>
              <button className="w-full mt-4 bg-blue-50 text-blue-600 py-2 rounded-lg font-medium hover:bg-blue-100 transition-colors">
                Explore Community
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};