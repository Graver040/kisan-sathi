export interface FarmerProfile {
  id?: string;
  name: string;
  phone: string;
  state: string;
  district: string;
  pincode: string;
  village?: string;
}

export interface CropDetails {
  id?: string;
  farmerId?: string;
  cropType: string;
  soilType: string;
  fieldSize: number;
  fieldUnit: 'acre' | 'hectare' | 'bigha';
  sowingDate: string;
  irrigationType: 'drip' | 'sprinkler' | 'flood' | 'rainfed';
}

export interface WaterRecommendation {
  dailyWater: number;
  irrigationInterval: number;
  bestTime: string;
  notes: string[];
}

export interface FertilizerRecommendation {
  name: string;
  quantity: number;
  unit: string;
  frequency: string;
  applicationMethod: string;
}

export interface WeatherAlert {
  id: string;
  type: 'rain' | 'drought' | 'heat' | 'cold' | 'storm';
  severity: 'low' | 'medium' | 'high';
  title: string;
  message: string;
  recommendation: string;
  date: string;
}

export interface PestDisease {
  id: string;
  name: string;
  type: 'pest' | 'disease';
  riskLevel: 'low' | 'medium' | 'high';
  symptoms: string[];
  prevention: string[];
  treatment: string[];
  affectedCrops: string[];
}

export interface ChecklistItem {
  id: string;
  task: string;
  category: 'watering' | 'fertilizing' | 'inspection' | 'other';
  frequency: 'daily' | 'weekly' | 'monthly';
  completed: boolean;
  dueDate: string;
}

export interface ExpenseEntry {
  id: string;
  category: 'seeds' | 'fertilizer' | 'pesticide' | 'labor' | 'equipment' | 'irrigation' | 'other';
  description: string;
  amount: number;
  date: string;
}

export interface YieldEstimate {
  expectedYield: number;
  unit: string;
  marketPrice: number;
  expectedRevenue: number;
  totalExpenses: number;
  expectedProfit: number;
}

export interface GovernmentScheme {
  id: string;
  name: string;
  description: string;
  eligibility: string[];
  benefits: string[];
  applyLink?: string;
  deadline?: string;
}

export interface CropDiagnosis {
  id: string;
  imageUrl: string;
  problem: string;
  confidence: number;
  description: string;
  solutions: string[];
  preventiveMeasures: string[];
}
