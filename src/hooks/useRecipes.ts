import { useState, useEffect } from 'react';
import { Recipe } from '../types/Recipe';

// Mock recipe data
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
    instructions: [
      'Heat oil in a large pan over medium-high heat',
      'Add diced onion and garlic, cook until fragrant',
      'Push vegetables to one side, scramble eggs on the other side',
      'Add cooked rice and mix everything together',
      'Season with soy sauce and salt to taste',
      'Serve hot and enjoy!'
    ],
    tags: ['Quick', 'One-pot', 'Asian'],
    equipment: ['Pan', 'Spatula'],
    nutritionInfo: {
      protein: 12,
      carbs: 45,
      fat: 8,
      fiber: 2,
    },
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
    ingredients: ['pasta', 'tomato', 'garlic', 'onion', 'olive oil', 'basil', 'salt', 'pepper'],
    instructions: [
      'Boil water in a large pot and cook pasta according to package directions',
      'Heat olive oil in a pan and sauté garlic and onion',
      'Add diced tomatoes and cook until soft',
      'Season with salt, pepper, and fresh basil',
      'Toss cooked pasta with the sauce',
      'Serve with grated cheese if available'
    ],
    tags: ['Italian', 'Vegetarian', 'Comfort'],
    equipment: ['Pot', 'Pan', 'Colander'],
    nutritionInfo: {
      protein: 10,
      carbs: 52,
      fat: 6,
      fiber: 4,
    },
  },
  {
    id: '3',
    name: 'Potato Curry',
    description: 'Spicy and flavorful potato curry',
    image: 'https://images.pexels.com/photos/2474658/pexels-photo-2474658.jpeg',
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    difficulty: 'Medium',
    rating: 4.7,
    calories: 220,
    ingredients: ['potato', 'onion', 'tomato', 'ginger', 'garlic', 'cumin', 'turmeric', 'oil'],
    instructions: [
      'Peel and cube potatoes',
      'Heat oil and add cumin seeds',
      'Add onion, ginger, garlic and sauté',
      'Add tomatoes and spices',
      'Add potatoes and water, simmer until tender',
      'Garnish with fresh herbs and serve'
    ],
    tags: ['Indian', 'Spicy', 'Vegetarian'],
    equipment: ['Pan', 'Knife', 'Cutting board'],
    nutritionInfo: {
      protein: 6,
      carbs: 42,
      fat: 4,
      fiber: 5,
    },
  },
  {
    id: '4',
    name: 'Chicken Stir Fry',
    description: 'Quick and healthy chicken stir fry',
    image: 'https://images.pexels.com/photos/2233348/pexels-photo-2233348.jpeg',
    prepTime: 10,
    cookTime: 12,
    servings: 2,
    difficulty: 'Easy',
    rating: 4.4,
    calories: 350,
    ingredients: ['chicken', 'onion', 'bell pepper', 'garlic', 'soy sauce', 'oil', 'ginger'],
    instructions: [
      'Cut chicken into small pieces',
      'Heat oil in a wok or large pan',
      'Cook chicken until golden brown',
      'Add vegetables and stir fry',
      'Season with soy sauce and serve',
      'Serve over rice if desired'
    ],
    tags: ['Protein', 'Quick', 'Healthy'],
    equipment: ['Wok', 'Knife'],
    nutritionInfo: {
      protein: 28,
      carbs: 15,
      fat: 12,
      fiber: 3,
    },
  },
];

export const useRecipes = (ingredients: string[], filter: string) => {
  const [suggestedRecipes, setSuggestedRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    
    // Simulate API call delay
    const timer = setTimeout(() => {
      let filteredRecipes = [...mockRecipes];

      // Filter by ingredients if provided
      if (ingredients.length > 0) {
        filteredRecipes = filteredRecipes.map(recipe => {
          const matchingIngredients = recipe.ingredients.filter(ingredient =>
            ingredients.some(userIngredient => 
              ingredient.toLowerCase().includes(userIngredient.toLowerCase()) ||
              userIngredient.toLowerCase().includes(ingredient.toLowerCase())
            )
          );
          
          const matchPercentage = Math.round((matchingIngredients.length / recipe.ingredients.length) * 100);
          
          const missingIngredients = recipe.ingredients.filter(ingredient =>
            !ingredients.some(userIngredient => 
              ingredient.toLowerCase().includes(userIngredient.toLowerCase()) ||
              userIngredient.toLowerCase().includes(ingredient.toLowerCase())
            )
          );

          return {
            ...recipe,
            matchPercentage,
            missingIngredients,
          };
        }).filter(recipe => recipe.matchPercentage! > 0)
        .sort((a, b) => b.matchPercentage! - a.matchPercentage!);
      }

      // Apply quick filters
      switch (filter) {
        case 'quick':
          filteredRecipes = filteredRecipes.filter(recipe => 
            (recipe.prepTime + recipe.cookTime) <= 15
          );
          break;
        case 'lazy':
          filteredRecipes = filteredRecipes.filter(recipe => 
            recipe.tags.includes('One-pot')
          );
          break;
        case 'batch':
          filteredRecipes = filteredRecipes.filter(recipe => 
            recipe.servings >= 4
          );
          break;
      }

      setSuggestedRecipes(filteredRecipes);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [ingredients, filter]);

  return { suggestedRecipes, loading };
};