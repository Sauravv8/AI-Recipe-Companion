import React from 'react';
import { Clock, Zap, Calendar, ChefHat } from 'lucide-react';

interface QuickFiltersProps {
  selectedFilter: string;
  onFilterChange: (filter: string) => void;
}

const filters = [
  { id: 'all', label: 'All', icon: ChefHat },
  { id: 'quick', label: '≤15 min', icon: Zap },
  { id: 'lazy', label: 'One-pot', icon: Clock },
  { id: 'batch', label: 'Batch', icon: Calendar },
];

export const QuickFilters: React.FC<QuickFiltersProps> = ({
  selectedFilter,
  onFilterChange,
}) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {filters.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => onFilterChange(id)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
            selectedFilter === id
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200'
              : 'bg-white text-gray-600 border border-gray-200 hover:border-emerald-300 hover:text-emerald-600'
          }`}
        >
          <Icon size={16} />
          {label}
        </button>
      ))}
    </div>
  );
};