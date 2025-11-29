import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface PantryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  expiryDate?: string;
  category: string;
  addedDate: string;
}

interface PantryContextType {
  pantryItems: PantryItem[];
  addItem: (item: Omit<PantryItem, 'id' | 'addedDate'>) => void;
  updateItem: (id: string, updates: Partial<PantryItem>) => void;
  removeItem: (id: string) => void;
  getExpiringItems: () => PantryItem[];
}

const PantryContext = createContext<PantryContextType | undefined>(undefined);

export const PantryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [pantryItems, setPantryItems] = useState<PantryItem[]>([
    {
      id: '1',
      name: 'eggs',
      quantity: 12,
      unit: 'pieces',
      expiryDate: '2024-12-25',
      category: 'Dairy & Eggs',
      addedDate: '2024-12-15',
    },
    {
      id: '2',
      name: 'rice',
      quantity: 2,
      unit: 'kg',
      category: 'Grains',
      addedDate: '2024-12-10',
    },
    {
      id: '3',
      name: 'tomato',
      quantity: 5,
      unit: 'pieces',
      expiryDate: '2024-12-22',
      category: 'Vegetables',
      addedDate: '2024-12-18',
    },
  ]);

  const addItem = (item: Omit<PantryItem, 'id' | 'addedDate'>) => {
    const newItem: PantryItem = {
      ...item,
      id: Date.now().toString(),
      addedDate: new Date().toISOString().split('T')[0],
    };
    setPantryItems(prev => [...prev, newItem]);
  };

  const updateItem = (id: string, updates: Partial<PantryItem>) => {
    setPantryItems(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const removeItem = (id: string) => {
    setPantryItems(prev => prev.filter(item => item.id !== id));
  };

  const getExpiringItems = () => {
    const today = new Date();
    const threeDaysFromNow = new Date(today);
    threeDaysFromNow.setDate(today.getDate() + 3);

    return pantryItems.filter(item => {
      if (!item.expiryDate) return false;
      const expiryDate = new Date(item.expiryDate);
      return expiryDate <= threeDaysFromNow;
    });
  };

  return (
    <PantryContext.Provider value={{
      pantryItems,
      addItem,
      updateItem,
      removeItem,
      getExpiringItems,
    }}>
      {children}
    </PantryContext.Provider>
  );
};

export const usePantryContext = () => {
  const context = useContext(PantryContext);
  if (!context) {
    throw new Error('usePantryContext must be used within PantryProvider');
  }
  return context;
};