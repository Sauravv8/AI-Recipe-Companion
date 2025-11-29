import React, { useState } from 'react';
import { Plus, AlertTriangle, Package, Calendar, Trash2 } from 'lucide-react';
import { usePantryContext } from '../contexts/PantryContext';
import { AddItemModal } from '../components/AddItemModal';

export const Pantry: React.FC = () => {
  const { pantryItems, removeItem, getExpiringItems } = usePantryContext();
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const expiringItems = getExpiringItems();
  
  const categories = ['all', 'Vegetables', 'Fruits', 'Dairy & Eggs', 'Grains', 'Spices', 'Meat', 'Other'];
  
  const filteredItems = selectedCategory === 'all' 
    ? pantryItems 
    : pantryItems.filter(item => item.category === selectedCategory);

  const getExpiryStatus = (expiryDate?: string) => {
    if (!expiryDate) return 'none';
    
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'expired';
    if (diffDays <= 3) return 'expiring';
    return 'fresh';
  };

  const getExpiryColor = (status: string) => {
    switch (status) {
      case 'expired': return 'text-red-600 bg-red-100';
      case 'expiring': return 'text-orange-600 bg-orange-100';
      case 'fresh': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
              <Package className="text-emerald-600" size={32} />
              My Pantry
            </h1>
            <p className="text-gray-600">Manage your ingredients and track expiry dates</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700 transition-colors font-medium flex items-center gap-2"
          >
            <Plus size={20} />
            Add Item
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Expiring Items Alert */}
            {expiringItems.length > 0 && (
              <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="text-orange-500 mt-1" size={24} />
                  <div>
                    <h3 className="font-bold text-orange-800 mb-2">
                      Items Expiring Soon
                    </h3>
                    <p className="text-sm text-orange-700 mb-4">
                      {expiringItems.length} item{expiringItems.length !== 1 ? 's' : ''} expiring in the next 3 days
                    </p>
                    <div className="space-y-2">
                      {expiringItems.slice(0, 3).map(item => (
                        <div key={item.id} className="bg-white/80 rounded-lg p-3">
                          <span className="font-medium text-gray-900 capitalize">{item.name}</span>
                          <div className="text-xs text-orange-600 mt-1">
                            Expires {new Date(item.expiryDate!).toLocaleDateString()}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Category Filter */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Categories</h2>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      selectedCategory === category
                        ? 'bg-emerald-600 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Stats</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Items</span>
                  <span className="font-bold text-gray-900">{pantryItems.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Expiring Soon</span>
                  <span className="font-bold text-orange-600">{expiringItems.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Categories</span>
                  <span className="font-bold text-gray-900">{categories.length - 1}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredItems.map(item => {
                  const expiryStatus = getExpiryStatus(item.expiryDate);
                  return (
                    <div key={item.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-bold text-gray-900 capitalize text-lg">{item.name}</h3>
                            {expiryStatus !== 'none' && (
                              <span className={`px-3 py-1 rounded-full text-xs font-bold ${getExpiryColor(expiryStatus)}`}>
                                {expiryStatus}
                              </span>
                            )}
                          </div>
                          <div className="text-2xl font-bold text-emerald-600 mb-1">
                            {item.quantity} {item.unit}
                          </div>
                          <div className="text-sm text-gray-600 mb-3">
                            {item.category}
                          </div>
                          {item.expiryDate && (
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                              <Calendar size={14} />
                              <span>Expires {new Date(item.expiryDate).toLocaleDateString()}</span>
                            </div>
                          )}
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition-all duration-200"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="bg-gray-100 rounded-full p-6 w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                  <Package className="text-gray-400" size={32} />
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-3">
                  {selectedCategory === 'all' ? 'Your pantry is empty' : `No items in ${selectedCategory}`}
                </h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  {selectedCategory === 'all' 
                    ? 'Start building your pantry by adding ingredients you have at home.'
                    : `Add some ${selectedCategory.toLowerCase()} items to get started.`
                  }
                </p>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-emerald-700 transition-colors flex items-center gap-2 mx-auto"
                >
                  <Plus size={20} />
                  Add First Item
                </button>
              </div>
            )}
          </div>
        </div>

        <AddItemModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
        />
      </div>
    </div>
  );
};