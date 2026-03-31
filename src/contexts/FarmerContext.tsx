import React, { createContext, useContext, useState, ReactNode } from 'react';
import { FarmerProfile, CropDetails, ExpenseEntry, ChecklistItem } from '@/types/farmer';

interface FarmerContextType {
  farmer: FarmerProfile | null;
  setFarmer: (farmer: FarmerProfile | null) => void;
  cropDetails: CropDetails | null;
  setCropDetails: (crop: CropDetails | null) => void;
  expenses: ExpenseEntry[];
  addExpense: (expense: ExpenseEntry) => void;
  removeExpense: (id: string) => void;
  checklist: ChecklistItem[];
  toggleChecklistItem: (id: string) => void;
  isLoggedIn: boolean;
  logout: () => void;
}

const FarmerContext = createContext<FarmerContextType | undefined>(undefined);

const DEFAULT_CHECKLIST: ChecklistItem[] = [
  { id: '1', task: 'Check soil moisture level', category: 'watering', frequency: 'daily', completed: false, dueDate: new Date().toISOString() },
  { id: '2', task: 'Inspect leaves for pests or diseases', category: 'inspection', frequency: 'daily', completed: false, dueDate: new Date().toISOString() },
  { id: '3', task: 'Water crops as per schedule', category: 'watering', frequency: 'daily', completed: false, dueDate: new Date().toISOString() },
  { id: '4', task: 'Check weather forecast', category: 'other', frequency: 'daily', completed: false, dueDate: new Date().toISOString() },
  { id: '5', task: 'Apply fertilizer if scheduled', category: 'fertilizing', frequency: 'weekly', completed: false, dueDate: new Date().toISOString() },
  { id: '6', task: 'Remove weeds from field', category: 'other', frequency: 'weekly', completed: false, dueDate: new Date().toISOString() },
  { id: '7', task: 'Check irrigation system', category: 'watering', frequency: 'weekly', completed: false, dueDate: new Date().toISOString() },
  { id: '8', task: 'Record plant growth observations', category: 'inspection', frequency: 'weekly', completed: false, dueDate: new Date().toISOString() },
];

export function FarmerProvider({ children }: { children: ReactNode }) {
  const [farmer, setFarmer] = useState<FarmerProfile | null>(null);
  const [cropDetails, setCropDetails] = useState<CropDetails | null>(null);
  const [expenses, setExpenses] = useState<ExpenseEntry[]>([]);
  const [checklist, setChecklist] = useState<ChecklistItem[]>(DEFAULT_CHECKLIST);

  const addExpense = (expense: ExpenseEntry) => {
    setExpenses(prev => [...prev, expense]);
  };

  const removeExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const toggleChecklistItem = (id: string) => {
    setChecklist(prev =>
      prev.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const logout = () => {
    setFarmer(null);
    setCropDetails(null);
    setExpenses([]);
    setChecklist(DEFAULT_CHECKLIST);
  };

  return (
    <FarmerContext.Provider
      value={{
        farmer,
        setFarmer,
        cropDetails,
        setCropDetails,
        expenses,
        addExpense,
        removeExpense,
        checklist,
        toggleChecklistItem,
        isLoggedIn: farmer !== null,
        logout,
      }}
    >
      {children}
    </FarmerContext.Provider>
  );
}

export function useFarmer() {
  const context = useContext(FarmerContext);
  if (context === undefined) {
    throw new Error('useFarmer must be used within a FarmerProvider');
  }
  return context;
}
