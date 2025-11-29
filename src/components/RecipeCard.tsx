import React from 'react';
import { Clock, Users, Star, Flame, Percent } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Recipe } from '../types/Recipe';

interface RecipeCardProps {
  recipe: Recipe;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  return (
    <Link to={`/cooking/${recipe.id}`}>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
        {/* Recipe Image */}
        <div className="relative h-40 bg-gradient-to-br from-orange-200 to-emerald-200 overflow-hidden">
          <img
            src={recipe.image}
            alt={recipe.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {recipe.matchPercentage && (
            <div className="absolute top-3 right-3 bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
              <Percent size={12} />
              {recipe.matchPercentage}%
            </div>
          )}
          <div className="absolute bottom-3 left-3 flex gap-2">
            {recipe.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Recipe Info */}
        <div className="p-5">
          <h3 className="font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors text-lg">
            {recipe.name}
          </h3>
          
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span>{recipe.prepTime + recipe.cookTime} min</span>
            </div>
            <div className="flex items-center gap-1">
              <Users size={14} />
              <span>{recipe.servings}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star size={14} className="text-yellow-500" />
              <span>{recipe.rating}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Flame size={16} className="text-orange-500" />
              <span className="text-sm text-gray-600">{recipe.calories} cal</span>
            </div>
            <div className="text-sm text-emerald-600 font-bold bg-emerald-50 px-3 py-1 rounded-full">
              {recipe.difficulty}
            </div>
          </div>

          {recipe.missingIngredients && recipe.missingIngredients.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-500 mb-1">Missing ingredients:</p>
              <div className="flex flex-wrap gap-1">
                {recipe.missingIngredients.slice(0, 3).map((ingredient) => (
                  <span
                    key={ingredient}
                    className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-medium"
                  >
                    {ingredient}
                  </span>
                ))}
                {recipe.missingIngredients.length > 3 && (
                  <span className="text-xs text-gray-500">
                    +{recipe.missingIngredients.length - 3} more
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};