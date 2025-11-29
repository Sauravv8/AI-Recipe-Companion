export interface Recipe {
  id: string;
  name: string;
  description: string;
  image: string;
  prepTime: number; // in minutes
  cookTime: number; // in minutes
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  rating: number;
  calories: number;
  ingredients: string[];
  instructions: string[];
  tags: string[];
  equipment: string[];
  nutritionInfo: {
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
  };
  matchPercentage?: number;
  missingIngredients?: string[];
  substitutes?: { [key: string]: string[] };
}

export interface CommunityRecipe extends Recipe {
  authorId: string;
  authorName: string;
  authorAvatar: string;
  likes: number;
  comments: number;
  createdAt: string;
  isLiked: boolean;
}