import React from 'react';
import { Settings, Star, Clock, Users, Award, BookOpen, Heart, ChefHat } from 'lucide-react';
import { useRecipeContext } from '../contexts/RecipeContext';

export const Profile: React.FC = () => {
  const { favoriteRecipes, recentRecipes } = useRecipeContext();

  const stats = [
    { label: 'Recipes Tried', value: '23', icon: ChefHat, color: 'text-emerald-600 bg-emerald-100' },
    { label: 'Favorites', value: favoriteRecipes.length.toString(), icon: Heart, color: 'text-red-600 bg-red-100' },
    { label: 'Cook Time', value: '12h', icon: Clock, color: 'text-blue-600 bg-blue-100' },
    { label: 'Shared', value: '5', icon: Users, color: 'text-purple-600 bg-purple-100' },
  ];

  const achievements = [
    { name: 'First Recipe', description: 'Completed your first recipe', icon: '🍳', earned: true },
    { name: 'Quick Cook', description: 'Made 10 recipes under 15 minutes', icon: '⚡', earned: true },
    { name: 'Healthy Chef', description: 'Tried 5 healthy recipes', icon: '🥗', earned: false },
    { name: 'Social Cook', description: 'Shared 10 recipes', icon: '👥', earned: false },
  ];

  return (
    <div className="pb-20 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-600 to-blue-600 text-white">
        <div className="px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <ChefHat size={32} />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Alex Johnson</h1>
                <p className="text-emerald-100">Home Chef</p>
                <div className="flex items-center gap-2 mt-1">
                  <Star size={16} className="text-yellow-300" />
                  <span className="text-sm">Level 3 Cook</span>
                </div>
              </div>
            </div>
            <button className="text-white/80 hover:text-white transition-colors">
              <Settings size={24} />
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${stat.color}`}>
                    <stat.icon size={20} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-sm text-white/80">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Achievements */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Award className="text-yellow-500" size={24} />
            <h2 className="text-xl font-bold text-gray-900">Achievements</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <div key={index} className={`p-4 rounded-xl border-2 ${
                achievement.earned 
                  ? 'border-emerald-200 bg-emerald-50' 
                  : 'border-gray-200 bg-gray-50'
              }`}>
                <div className="text-2xl mb-2">{achievement.icon}</div>
                <h3 className={`font-medium mb-1 ${
                  achievement.earned ? 'text-emerald-800' : 'text-gray-600'
                }`}>
                  {achievement.name}
                </h3>
                <p className={`text-sm ${
                  achievement.earned ? 'text-emerald-600' : 'text-gray-500'
                }`}>
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="text-blue-500" size={24} />
            <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
          </div>
          <div className="space-y-3">
            {recentRecipes.slice(0, 5).map((recipe, index) => (
              <div key={recipe.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{recipe.name}</h3>
                  <p className="text-sm text-gray-600">Cooked 2 days ago</p>
                </div>
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star size={16} />
                  <span className="text-sm">{recipe.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Favorites */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Heart className="text-red-500" size={24} />
            <h2 className="text-xl font-bold text-gray-900">Favorite Recipes</h2>
          </div>
          {favoriteRecipes.length > 0 ? (
            <div className="grid grid-cols-2 gap-4">
              {favoriteRecipes.slice(0, 4).map((recipe) => (
                <div key={recipe.id} className="relative rounded-lg overflow-hidden">
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="w-full h-24 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50 flex items-end">
                    <div className="p-3 text-white">
                      <h3 className="font-medium text-sm">{recipe.name}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Heart className="text-gray-300 mx-auto mb-2" size={32} />
              <p className="text-gray-600">No favorite recipes yet</p>
              <p className="text-sm text-gray-500">Start cooking to add favorites!</p>
            </div>
          )}
        </div>

        {/* Preferences */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Preferences</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Dietary Restrictions</span>
              <span className="text-sm text-gray-500">None</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Skill Level</span>
              <span className="text-sm text-emerald-600 font-medium">Intermediate</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Cooking Time Preference</span>
              <span className="text-sm text-gray-500">Under 30 min</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Notifications</span>
              <span className="text-sm text-emerald-600 font-medium">Enabled</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};