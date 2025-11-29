import React, { useState } from 'react';
import { Heart, MessageCircle, Share, Star, TrendingUp, Filter, Plus } from 'lucide-react';
import { CommunityRecipe } from '../types/Recipe';

const mockCommunityRecipes: CommunityRecipe[] = [
  {
    id: 'c1',
    name: 'Maggi Masala Hack',
    description: 'The ultimate hostel Maggi with secret spices',
    image: 'https://images.pexels.com/photos/1109197/pexels-photo-1109197.jpeg',
    prepTime: 2,
    cookTime: 5,
    servings: 1,
    difficulty: 'Easy',
    rating: 4.8,
    calories: 280,
    ingredients: ['maggi noodles', 'onion', 'tomato', 'green chili', 'masala'],
    instructions: ['Boil water', 'Add vegetables', 'Add noodles and masala', 'Cook for 2-3 minutes'],
    tags: ['Quick', 'Student Hack', 'Under ₹50'],
    equipment: ['Pan'],
    nutritionInfo: { protein: 8, carbs: 45, fat: 12, fiber: 2 },
    authorId: 'user1',
    authorName: 'Rahul Sharma',
    authorAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    likes: 234,
    comments: 18,
    createdAt: '2024-12-15',
    isLiked: false,
  },
  {
    id: 'c2',
    name: 'Bread Pizza in Pan',
    description: 'No oven? No problem! Make pizza on stovetop',
    image: 'https://images.pexels.com/photos/845812/pexels-photo-845812.jpeg',
    prepTime: 5,
    cookTime: 8,
    servings: 2,
    difficulty: 'Easy',
    rating: 4.6,
    calories: 320,
    ingredients: ['bread', 'tomato sauce', 'cheese', 'onion', 'bell pepper'],
    instructions: ['Spread sauce on bread', 'Add toppings', 'Cook in covered pan', 'Serve hot'],
    tags: ['No Oven', 'Student Hack', 'Quick'],
    equipment: ['Pan', 'Lid'],
    nutritionInfo: { protein: 15, carbs: 35, fat: 18, fiber: 3 },
    authorId: 'user2',
    authorName: 'Priya Patel',
    authorAvatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
    likes: 189,
    comments: 25,
    createdAt: '2024-12-18',
    isLiked: true,
  },
];

export const Community: React.FC = () => {
  const [recipes, setRecipes] = useState<CommunityRecipe[]>(mockCommunityRecipes);
  const [selectedTab, setSelectedTab] = useState('trending');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'under-50', 'quick', 'no-oven', 'student-hacks', 'healthy'];
  const tabs = [
    { id: 'trending', label: 'Trending', icon: TrendingUp },
    { id: 'latest', label: 'Latest', icon: Filter },
    { id: 'following', label: 'Following', icon: Heart },
  ];

  const handleLike = (recipeId: string) => {
    setRecipes(prev => prev.map(recipe => 
      recipe.id === recipeId 
        ? { 
            ...recipe, 
            isLiked: !recipe.isLiked,
            likes: recipe.isLiked ? recipe.likes - 1 : recipe.likes + 1
          }
        : recipe
    ));
  };

  return (
    <div className="pb-20 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-10">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">Community</h1>
            <button className="bg-emerald-600 text-white p-3 rounded-xl hover:bg-emerald-700 transition-colors">
              <Plus size={20} />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-4">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setSelectedTab(id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  selectedTab === id
                    ? 'bg-emerald-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category === 'all' ? 'All' : 
                 category === 'under-50' ? 'Under ₹50' :
                 category === 'no-oven' ? 'No Oven' :
                 category === 'student-hacks' ? 'Student Hacks' :
                 category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recipes Feed */}
      <div className="px-6 py-4">
        <div className="space-y-6">
          {recipes.map(recipe => (
            <div key={recipe.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              {/* Author Header */}
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={recipe.authorAvatar}
                    alt={recipe.authorName}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-medium text-gray-900">{recipe.authorName}</h3>
                    <p className="text-sm text-gray-600">{recipe.createdAt}</p>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <Share size={20} />
                </button>
              </div>

              {/* Recipe Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {recipe.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                  <Star size={12} className="text-yellow-400" />
                  {recipe.rating}
                </div>
              </div>

              {/* Recipe Info */}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{recipe.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{recipe.description}</p>

                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                  <span>⏱️ {recipe.prepTime + recipe.cookTime} min</span>
                  <span>👥 {recipe.servings} servings</span>
                  <span>🔥 {recipe.calories} cal</span>
                  <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs font-medium">
                    {recipe.difficulty}
                  </span>
                </div>

                {/* Engagement */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleLike(recipe.id)}
                      className={`flex items-center gap-2 text-sm transition-colors ${
                        recipe.isLiked 
                          ? 'text-red-500' 
                          : 'text-gray-600 hover:text-red-500'
                      }`}
                    >
                      <Heart size={16} className={recipe.isLiked ? 'fill-current' : ''} />
                      <span>{recipe.likes}</span>
                    </button>
                    
                    <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-500 transition-colors">
                      <MessageCircle size={16} />
                      <span>{recipe.comments}</span>
                    </button>
                  </div>

                  <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
                    Try Recipe
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center py-8">
          <button className="bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors">
            Load More Recipes
          </button>
        </div>
      </div>
    </div>
  );
};