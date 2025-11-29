import React, { useState } from 'react';
import { Calendar, Plus, ChefHat, Clock, Users } from 'lucide-react';

interface MealPlan {
  id: string;
  day: string;
  date: string;
  breakfast?: { name: string; time: string };
  lunch?: { name: string; time: string };
  dinner?: { name: string; time: string };
}

export const MealPlan: React.FC = () => {
  const [currentWeek, setCurrentWeek] = useState(0);
  
  const getWeekDates = (weekOffset: number) => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay() + weekOffset * 7);
    
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const weekDates = getWeekDates(currentWeek);
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const [mealPlans] = useState<MealPlan[]>([
    {
      id: '1',
      day: 'Monday',
      date: '2024-12-23',
      breakfast: { name: 'Scrambled Eggs & Toast', time: '8:00 AM' },
      lunch: { name: 'Tomato Pasta', time: '1:00 PM' },
      dinner: { name: 'Chicken Stir Fry', time: '7:00 PM' },
    },
    {
      id: '2',
      day: 'Tuesday',
      date: '2024-12-24',
      lunch: { name: 'Egg Fried Rice', time: '1:00 PM' },
      dinner: { name: 'Potato Curry', time: '7:30 PM' },
    },
  ]);

  return (
    <div className="pb-20 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Calendar className="text-emerald-600" size={28} />
              Meal Planner
            </h1>
            <button className="bg-emerald-600 text-white p-3 rounded-xl hover:bg-emerald-700 transition-colors">
              <Plus size={20} />
            </button>
          </div>

          {/* Week Navigation */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setCurrentWeek(currentWeek - 1)}
              className="text-emerald-600 hover:text-emerald-700 font-medium"
            >
              ← Previous Week
            </button>
            <h2 className="font-semibold text-gray-900">
              {weekDates[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {' '}
              {weekDates[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </h2>
            <button
              onClick={() => setCurrentWeek(currentWeek + 1)}
              className="text-emerald-600 hover:text-emerald-700 font-medium"
            >
              Next Week →
            </button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-emerald-50 p-3 rounded-xl text-center">
              <div className="text-2xl font-bold text-emerald-600">12</div>
              <div className="text-sm text-emerald-700">Meals Planned</div>
            </div>
            <div className="bg-blue-50 p-3 rounded-xl text-center">
              <div className="text-2xl font-bold text-blue-600">2.5h</div>
              <div className="text-sm text-blue-700">Total Cook Time</div>
            </div>
            <div className="bg-orange-50 p-3 rounded-xl text-center">
              <div className="text-2xl font-bold text-orange-600">₹450</div>
              <div className="text-sm text-orange-700">Est. Budget</div>
            </div>
          </div>
        </div>
      </div>

      {/* Meal Plan Grid */}
      <div className="px-6 py-4">
        <div className="space-y-4">
          {weekDates.map((date, index) => {
            const dayName = dayNames[index];
            const dateStr = date.toISOString().split('T')[0];
            const dayPlan = mealPlans.find(plan => plan.date === dateStr);
            const isToday = date.toDateString() === new Date().toDateString();

            return (
              <div key={dateStr} className={`bg-white rounded-xl shadow-sm border ${isToday ? 'border-emerald-200 ring-2 ring-emerald-100' : 'border-gray-100'}`}>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`text-center ${isToday ? 'text-emerald-600' : 'text-gray-900'}`}>
                        <div className="font-bold">{dayName}</div>
                        <div className="text-sm">{date.getDate()}</div>
                      </div>
                      {isToday && (
                        <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-medium">
                          Today
                        </span>
                      )}
                    </div>
                    <button className="text-gray-400 hover:text-emerald-600 transition-colors">
                      <Plus size={20} />
                    </button>
                  </div>

                  <div className="space-y-3">
                    {/* Breakfast */}
                    <div className="flex items-center gap-3">
                      <div className="bg-yellow-100 p-2 rounded-lg">
                        <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                      </div>
                      <div className="flex-1">
                        {dayPlan?.breakfast ? (
                          <div>
                            <div className="font-medium text-gray-900">{dayPlan.breakfast.name}</div>
                            <div className="text-sm text-gray-600 flex items-center gap-2">
                              <Clock size={12} />
                              {dayPlan.breakfast.time}
                            </div>
                          </div>
                        ) : (
                          <div className="text-gray-500 text-sm">No breakfast planned</div>
                        )}
                      </div>
                    </div>

                    {/* Lunch */}
                    <div className="flex items-center gap-3">
                      <div className="bg-orange-100 p-2 rounded-lg">
                        <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                      </div>
                      <div className="flex-1">
                        {dayPlan?.lunch ? (
                          <div>
                            <div className="font-medium text-gray-900">{dayPlan.lunch.name}</div>
                            <div className="text-sm text-gray-600 flex items-center gap-2">
                              <Clock size={12} />
                              {dayPlan.lunch.time}
                            </div>
                          </div>
                        ) : (
                          <div className="text-gray-500 text-sm">No lunch planned</div>
                        )}
                      </div>
                    </div>

                    {/* Dinner */}
                    <div className="flex items-center gap-3">
                      <div className="bg-purple-100 p-2 rounded-lg">
                        <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                      </div>
                      <div className="flex-1">
                        {dayPlan?.dinner ? (
                          <div>
                            <div className="font-medium text-gray-900">{dayPlan.dinner.name}</div>
                            <div className="text-sm text-gray-600 flex items-center gap-2">
                              <Clock size={12} />
                              {dayPlan.dinner.time}
                            </div>
                          </div>
                        ) : (
                          <div className="text-gray-500 text-sm">No dinner planned</div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* AI Suggestions */}
        <div className="mt-6 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl p-4 border border-emerald-100">
          <div className="flex items-start gap-3">
            <div className="bg-emerald-100 p-2 rounded-lg">
              <ChefHat className="text-emerald-600" size={20} />
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-1">AI Meal Suggestions</h3>
              <p className="text-sm text-gray-600 mb-3">
                Based on your pantry and preferences, here are some balanced meal ideas for the week:
              </p>
              <div className="space-y-2">
                <div className="bg-white rounded-lg p-3 text-sm">
                  <span className="font-medium">Wednesday:</span> Try making Dal Rice - you have lentils expiring soon!
                </div>
                <div className="bg-white rounded-lg p-3 text-sm">
                  <span className="font-medium">Friday:</span> Perfect day for Veggie Stir Fry with your fresh vegetables
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};