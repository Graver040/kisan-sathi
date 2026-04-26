import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { FarmerProfile, CropDetails, ExpenseEntry, ChecklistItem } from '@/types/farmer';

export type SubscriptionTier = 'free' | 'monthly' | 'annual';

const API_URL = 'http://localhost:5002/api';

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
  subscriptionTier: SubscriptionTier;
  setSubscriptionTier: (tier: SubscriptionTier) => void;
  diagnosisCount: number;
  incrementDiagnosis: () => void;
  extraUploads: number;
  addExtraUploads: (amount: number) => void;
  fetchFarmerData: (farmerId: string) => Promise<void>;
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
  const [farmer, setFarmer] = useState<FarmerProfile | null>(() => {
    const saved = localStorage.getItem('kisan_farmer');
    return saved ? JSON.parse(saved) : null;
  });
  const [cropDetails, setCropDetails] = useState<CropDetails | null>(() => {
    const saved = localStorage.getItem('kisan_cropDetails');
    return saved ? JSON.parse(saved) : null;
  });
  const [expenses, setExpenses] = useState<ExpenseEntry[]>(() => {
    const saved = localStorage.getItem('kisan_expenses');
    return saved ? JSON.parse(saved) : [];
  });
  const [checklist, setChecklist] = useState<ChecklistItem[]>(() => {
    const saved = localStorage.getItem('kisan_checklist');
    return saved ? JSON.parse(saved) : DEFAULT_CHECKLIST;
  });
  const [subscriptionTier, setSubscriptionTier] = useState<SubscriptionTier>(() => {
    const saved = localStorage.getItem('kisan_sub_tier');
    return saved ? JSON.parse(saved) : 'free';
  });
  const [diagnosisCount, setDiagnosisCount] = useState<number>(() => {
    const saved = localStorage.getItem('kisan_diag_count');
    return saved ? JSON.parse(saved) : 0;
  });
  const [extraUploads, setExtraUploads] = useState<number>(() => {
    const saved = localStorage.getItem('kisan_extra_uploads');
    return saved ? JSON.parse(saved) : 0;
  });

  const fetchFarmerData = async (farmerId: string) => {
    try {
      // Fetch Crop Details
      const cropRes = await fetch(`${API_URL}/crops/${farmerId}`);
      if (cropRes.ok) {
        const cropData = await cropRes.json();
        setCropDetails(cropData);
      }

      // Fetch Expenses
      const expenseRes = await fetch(`${API_URL}/expenses/${farmerId}`);
      if (expenseRes.ok) {
        const expenseData = await expenseRes.json();
        setExpenses(expenseData);
      }
    } catch (error) {
      console.error('Error fetching farmer data:', error);
    }
  };

  useEffect(() => {
    if (farmer) {
      localStorage.setItem('kisan_farmer', JSON.stringify(farmer));
      // Optionally fetch data from backend if we have a farmer ID
      if (farmer.id) {
        fetchFarmerData(farmer.id);
      }
    } else {
      localStorage.removeItem('kisan_farmer');
    }
  }, [farmer]);

  useEffect(() => {
    if (cropDetails) localStorage.setItem('kisan_cropDetails', JSON.stringify(cropDetails));
    else localStorage.removeItem('kisan_cropDetails');
  }, [cropDetails]);

  useEffect(() => {
    localStorage.setItem('kisan_expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('kisan_checklist', JSON.stringify(checklist));
  }, [checklist]);

  useEffect(() => {
    localStorage.setItem('kisan_sub_tier', JSON.stringify(subscriptionTier));
  }, [subscriptionTier]);

  const addExpense = async (expense: ExpenseEntry) => {
    // Add to local state first for responsiveness
    setExpenses(prev => [...prev, expense]);

    // Save to backend if logged in
    if (farmer?.id) {
      try {
        await fetch(`${API_URL}/expenses`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...expense, farmerId: farmer.id })
        });
      } catch (error) {
        console.error('Error saving expense:', error);
      }
    }
  };

  const removeExpense = async (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
    
    try {
      await fetch(`${API_URL}/expenses/${id}`, { method: 'DELETE' });
    } catch (error) {
      console.error('Error removing expense:', error);
    }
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
    setSubscriptionTier('free');
    setDiagnosisCount(0);
    setExtraUploads(0);
  };

  const incrementDiagnosis = () => {
    if (subscriptionTier === 'free') {
      if (extraUploads > 0) {
        setExtraUploads(prev => prev - 1);
      } else {
        setDiagnosisCount(prev => prev + 1);
      }
    }
  };

  const addExtraUploads = (amount: number) => {
    setExtraUploads(prev => prev + amount);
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
        subscriptionTier,
        setSubscriptionTier,
        diagnosisCount,
        incrementDiagnosis,
        extraUploads,
        addExtraUploads,
        fetchFarmerData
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
