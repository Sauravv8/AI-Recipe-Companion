import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { RecipeProvider } from './contexts/RecipeContext';
import { PantryProvider } from './contexts/PantryContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Home } from './pages/Home';
import { Recipes } from './pages/Recipes';
import { Pantry } from './pages/Pantry';
import { MealPlan } from './pages/MealPlan';
import { Community } from './pages/Community';
import { CookingMode } from './pages/CookingMode';
import { Profile } from './pages/Profile';

export default function App() {
  return (
    <PantryProvider>
      <RecipeProvider>
        <Router>
          <div className="flex h-screen bg-gray-50">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
              <Header />
              <main className="flex-1 overflow-y-auto">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/recipes" element={<Recipes />} />
                  <Route path="/pantry" element={<Pantry />} />
                  <Route path="/meal-plan" element={<MealPlan />} />
                  <Route path="/community" element={<Community />} />
                  <Route path="/cooking-mode" element={<CookingMode />} />
                  <Route path="/profile" element={<Profile />} />
                </Routes>
              </main>
            </div>
          </div>
        </Router>
      </RecipeProvider>
    </PantryProvider>
  );
}
