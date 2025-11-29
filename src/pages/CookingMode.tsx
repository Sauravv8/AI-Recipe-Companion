import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Pause, SkipForward, Clock, Users, ChefHat, Volume2 } from 'lucide-react';
import { useRecipes } from '../hooks/useRecipes';

export const CookingMode: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { suggestedRecipes } = useRecipes([], 'all');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timer, setTimer] = useState(0);
  const [stepTimer, setStepTimer] = useState<number | null>(null);

  const recipe = suggestedRecipes.find(r => r.id === id);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && stepTimer && stepTimer > 0) {
      interval = setInterval(() => {
        setStepTimer(prev => prev ? prev - 1 : null);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, stepTimer]);

  if (!recipe) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Recipe not found</h2>
          <button
            onClick={() => navigate('/')}
            className="text-emerald-600 hover:text-emerald-700"
          >
            Go back home
          </button>
        </div>
      </div>
    );
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleNextStep = () => {
    if (currentStep < recipe.instructions.length - 1) {
      setCurrentStep(currentStep + 1);
      setStepTimer(null);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setStepTimer(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="px-6 py-4">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={() => navigate(-1)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={24} />
            </button>
            <div className="flex-1">
              <h1 className="text-xl font-bold">{recipe.name}</h1>
              <div className="flex items-center gap-4 text-sm text-gray-400 mt-1">
                <div className="flex items-center gap-1">
                  <Clock size={14} />
                  <span>{recipe.prepTime + recipe.cookTime} min</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users size={14} />
                  <span>{recipe.servings} servings</span>
                </div>
                <div className="flex items-center gap-1">
                  <ChefHat size={14} />
                  <span>{recipe.difficulty}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
            <div
              className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / recipe.instructions.length) * 100}%` }}
            ></div>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-400">
            <span>Step {currentStep + 1} of {recipe.instructions.length}</span>
            {stepTimer && (
              <span className="text-emerald-400 font-mono">
                {formatTime(stepTimer)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Current Step */}
      <div className="px-6 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-gray-800 rounded-2xl p-8 mb-6">
            <div className="text-center mb-6">
              <div className="bg-emerald-500 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mx-auto mb-4">
                {currentStep + 1}
              </div>
              <h2 className="text-2xl font-bold mb-4">
                {recipe.instructions[currentStep]}
              </h2>
            </div>

            {/* Step Controls */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <button
                onClick={handlePrevStep}
                disabled={currentStep === 0}
                className="bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-full transition-colors"
              >
                <ArrowLeft size={20} />
              </button>

              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full transition-colors"
              >
                {isPlaying ? <Pause size={24} /> : <Play size={24} />}
              </button>

              <button
                onClick={handleNextStep}
                disabled={currentStep === recipe.instructions.length - 1}
                className="bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-full transition-colors"
              >
                <SkipForward size={20} />
              </button>
            </div>

            {/* Timer Controls */}
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => setStepTimer(300)} // 5 minutes
                className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm transition-colors"
              >
                5 min
              </button>
              <button
                onClick={() => setStepTimer(600)} // 10 minutes
                className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm transition-colors"
              >
                10 min
              </button>
              <button
                onClick={() => setStepTimer(900)} // 15 minutes
                className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm transition-colors"
              >
                15 min
              </button>
              <button className="bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-lg transition-colors">
                <Volume2 size={16} />
              </button>
            </div>
          </div>

          {/* Ingredients Needed */}
          <div className="bg-gray-800 rounded-xl p-6 mb-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <ChefHat size={20} />
              Ingredients for this recipe
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {recipe.ingredients.map((ingredient, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-gray-300">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="capitalize">{ingredient}</span>
                </div>
              ))}
            </div>
          </div>

          {/* All Steps Overview */}
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-semibold mb-4">All Steps</h3>
            <div className="space-y-3">
              {recipe.instructions.map((step, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentStep(index)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    index === currentStep
                      ? 'bg-emerald-600 text-white'
                      : index < currentStep
                      ? 'bg-gray-700 text-gray-300'
                      : 'bg-gray-700 hover:bg-gray-600 text-gray-400'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="font-medium">{index + 1}.</span>
                    <span className="text-sm">{step}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};