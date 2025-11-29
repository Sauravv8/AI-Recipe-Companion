import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Recipe } from '../types/Recipe';

interface RecipeContextType {
  favoriteRecipes: Recipe[];
  recentRecipes: Recipe[];
  addToFavorites: (recipe: Recipe) => void;
  removeFromFavorites: (recipeId: string) => void;
  addToRecent: (recipe: Recipe) => void;
}

const RecipeContext = createContext<RecipeContextType | undefined>(undefined);

export const RecipeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [favoriteRecipes, setFavoriteRecipes] = useState<Recipe[]>([]);
  const [recentRecipes, setRecentRecipes] = useState<Recipe[]>([]);

  const addToFavorites = (recipe: Recipe) => {
    setFavoriteRecipes(prev => {
      if (!prev.find(r => r.id === recipe.id)) {
        return [...prev, recipe];
      }
      return prev;
    });
  };

  const removeFromFavorites = (recipeId: string) => {
    setFavoriteRecipes(prev => prev.filter(r => r.id !== recipeId));
  };

  const addToRecent = (recipe: Recipe) => {
    setRecentRecipes(prev => {
      const filtered = prev.filter(r => r.id !== recipe.id);
      return [recipe, ...filtered].slice(0, 10);
    });
  };

  return (
    <RecipeContext.Provider value={{
      favoriteRecipes,
      recentRecipes,
      addToFavorites,
      removeFromFavorites,
      addToRecent,
    }}>
      {children}
    </RecipeContext.Provider>
  );
};

export const useRecipeContext = () => {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error('useRecipeContext must be used within RecipeProvider');
  }
  return context;
};