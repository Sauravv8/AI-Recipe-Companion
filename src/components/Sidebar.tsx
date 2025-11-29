import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Search, 
  Package, 
  Calendar, 
  Users, 
  User, 
  ChefHat,
  Settings,
  HelpCircle,
  LogOut
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Dashboard' },
    { path: '/recipes', icon: Search, label: 'Recipes' },
    { path: '/pantry', icon: Package, label: 'Pantry' },
    { path: '/meal-plan', icon: Calendar, label: 'Meal Plan' },
    { path: '/community', icon: Users, label: 'Community' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  const bottomItems = [
    { path: '/settings', icon: Settings, label: 'Settings' },
    { path: '/help', icon: HelpCircle, label: 'Help' },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-600 p-2 rounded-xl">
            <ChefHat className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">ChefMate</h1>
            <p className="text-sm text-gray-600">AI Cooking Companion</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {navItems.map(({ path, icon: Icon, label }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-emerald-600'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-white' : 'text-gray-500 group-hover:text-emerald-600'} />
                <span className="font-medium">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-gray-200">
        <div className="space-y-2 mb-4">
          {bottomItems.map(({ path, icon: Icon, label }) => (
            <Link
              key={path}
              to={path}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 hover:text-emerald-600 transition-all duration-200 group"
            >
              <Icon size={20} className="text-gray-500 group-hover:text-emerald-600" />
              <span className="font-medium">{label}</span>
            </Link>
          ))}
        </div>
        
        <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all duration-200 group w-full">
          <LogOut size={20} className="text-gray-500 group-hover:text-red-600" />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  );
};