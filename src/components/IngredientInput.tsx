import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

interface IngredientInputProps {
  ingredients: string[];
  onAdd: (ingredient: string) => void;
  onRemove: (ingredient: string) => void;
}

export const IngredientInput: React.FC<IngredientInputProps> = ({
  ingredients,
  onAdd,
  onRemove,
}) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAdd(inputValue.trim());
      setInputValue('');
    }
  };

  const commonIngredients = [
    'rice', 'eggs', 'onion', 'tomato', 'potato', 'chicken', 'bread', 'milk',
    'cheese', 'pasta', 'garlic', 'ginger', 'oil', 'salt', 'pepper', 'flour'
  ];

  return (
    <div className="space-y-4">
      {/* Input Form */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="flex-1 relative">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add ingredients you have..."
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all duration-200"
          />
        </div>
        <button
          type="submit"
          className="bg-emerald-600 text-white p-3 rounded-xl hover:bg-emerald-700 transition-colors duration-200 flex items-center justify-center"
        >
          <Plus size={20} />
        </button>
      </form>

      {/* Selected Ingredients */}
      {ingredients.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {ingredients.map((ingredient) => (
            <span
              key={ingredient}
              className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 animate-fadeIn"
            >
              {ingredient}
              <button
                onClick={() => onRemove(ingredient)}
                className="ml-1 text-emerald-600 hover:text-emerald-800 transition-colors"
              >
                <X size={14} />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Common Ingredients */}
      {ingredients.length === 0 && (
        <div>
          <p className="text-sm text-gray-600 mb-2">Quick add:</p>
          <div className="flex flex-wrap gap-2">
            {commonIngredients.slice(0, 8).map((ingredient) => (
              <button
                key={ingredient}
                onClick={() => onAdd(ingredient)}
                className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors duration-200"
              >
                {ingredient}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};