export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

export const CROP_TYPES = [
  { value: 'rice', label: 'Rice (धान)', waterNeed: 'high', season: 'kharif' },
  { value: 'wheat', label: 'Wheat (गेहूं)', waterNeed: 'medium', season: 'rabi' },
  { value: 'maize', label: 'Maize (मक्का)', waterNeed: 'medium', season: 'kharif' },
  { value: 'cotton', label: 'Cotton (कपास)', waterNeed: 'medium', season: 'kharif' },
  { value: 'sugarcane', label: 'Sugarcane (गन्ना)', waterNeed: 'high', season: 'perennial' },
  { value: 'soybean', label: 'Soybean (सोयाबीन)', waterNeed: 'medium', season: 'kharif' },
  { value: 'groundnut', label: 'Groundnut (मूंगफली)', waterNeed: 'low', season: 'kharif' },
  { value: 'mustard', label: 'Mustard (सरसों)', waterNeed: 'low', season: 'rabi' },
  { value: 'potato', label: 'Potato (आलू)', waterNeed: 'medium', season: 'rabi' },
  { value: 'tomato', label: 'Tomato (टमाटर)', waterNeed: 'medium', season: 'all' },
  { value: 'onion', label: 'Onion (प्याज)', waterNeed: 'low', season: 'rabi' },
  { value: 'chilli', label: 'Chilli (मिर्च)', waterNeed: 'medium', season: 'kharif' },
  { value: 'turmeric', label: 'Turmeric (हल्दी)', waterNeed: 'medium', season: 'kharif' },
  { value: 'banana', label: 'Banana (केला)', waterNeed: 'high', season: 'perennial' },
  { value: 'mango', label: 'Mango (आम)', waterNeed: 'medium', season: 'perennial' },
];

export const SOIL_TYPES = [
  { value: 'alluvial', label: 'Alluvial Soil (जलोढ़ मिट्टी)', crops: ['rice', 'wheat', 'sugarcane', 'maize'], irrigation: ['flood', 'sprinkler', 'drip'] },
  { value: 'black', label: 'Black Soil (काली मिट्टी)', crops: ['cotton', 'soybean', 'groundnut', 'wheat'], irrigation: ['drip', 'rainfed'] },
  { value: 'red', label: 'Red Soil (लाल मिट्टी)', crops: ['groundnut', 'potato', 'millets', 'pulses'], irrigation: ['drip', 'sprinkler'] },
  { value: 'laterite', label: 'Laterite Soil (लैटेराइट)', crops: ['tea', 'coffee', 'cashew', 'rubber'], irrigation: ['drip', 'sprinkler'] },
  { value: 'sandy', label: 'Sandy Soil (बालू मिट्टी)', crops: ['groundnut', 'millets', 'mustard'], irrigation: ['drip', 'sprinkler'] },
  { value: 'clay', label: 'Clay Soil (चिकनी मिट्टी)', crops: ['rice', 'wheat', 'jute'], irrigation: ['flood', 'drip'] },
  { value: 'loamy', label: 'Loamy Soil (दोमट मिट्टी)', crops: ['vegetables', 'fruits', 'wheat', 'pulses'], irrigation: ['drip', 'sprinkler', 'flood'] },
];

export const GROWTH_STAGES = [
  { stage: 'germination', label: 'Germination', daysRange: [0, 14] },
  { stage: 'seedling', label: 'Seedling', daysRange: [15, 30] },
  { stage: 'vegetative', label: 'Vegetative Growth', daysRange: [31, 60] },
  { stage: 'flowering', label: 'Flowering', daysRange: [61, 90] },
  { stage: 'fruiting', label: 'Fruiting', daysRange: [91, 120] },
  { stage: 'maturity', label: 'Maturity', daysRange: [121, 150] },
];

export const GOVERNMENT_SCHEMES = [
  {
    id: '1',
    name: 'PM-KISAN',
    description: 'Direct income support of ₹6,000 per year to farmer families',
    eligibility: ['Small and marginal farmers', 'Land ownership required', 'Valid bank account'],
    benefits: ['₹2,000 every 4 months', 'Direct bank transfer', 'No middlemen'],
    applyLink: 'https://pmkisan.gov.in',
  },
  {
    id: '2',
    name: 'Pradhan Mantri Fasal Bima Yojana',
    description: 'Crop insurance scheme for farmers against natural calamities',
    eligibility: ['All farmers growing notified crops', 'Both loanee and non-loanee farmers'],
    benefits: ['Low premium rates', 'Full insured sum coverage', 'Quick claim settlement'],
    applyLink: 'https://pmfby.gov.in',
  },
  {
    id: '3',
    name: 'Soil Health Card Scheme',
    description: 'Provides soil health cards to farmers with crop-wise fertilizer recommendations',
    eligibility: ['All farmers with agricultural land'],
    benefits: ['Free soil testing', 'Crop-wise recommendations', 'Improved soil health'],
    applyLink: 'https://soilhealth.dac.gov.in',
  },
  {
    id: '4',
    name: 'Kisan Credit Card',
    description: 'Provides farmers with affordable credit for agricultural needs',
    eligibility: ['Owner cultivators', 'Tenant farmers', 'Share croppers'],
    benefits: ['Low interest rates', 'Flexible repayment', 'ATM enabled card'],
    applyLink: 'https://www.nabard.org',
  },
  {
    id: '5',
    name: 'e-NAM (National Agriculture Market)',
    description: 'Online trading platform for agricultural commodities',
    eligibility: ['Registered farmers', 'Valid produce'],
    benefits: ['Better price discovery', 'Direct market access', 'Transparent transactions'],
    applyLink: 'https://enam.gov.in',
  },
];

export const COMMON_PESTS = [
  {
    id: 'p1',
    name: 'Stem Borer',
    type: 'pest' as const,
    riskLevel: 'high' as const,
    symptoms: ['Dead heart in young plants', 'White ear heads', 'Bore holes in stems'],
    prevention: ['Use resistant varieties', 'Timely sowing', 'Remove stubbles after harvest'],
    treatment: ['Apply Carbofuran granules', 'Use pheromone traps', 'Spray Chlorantraniliprole'],
    affectedCrops: ['rice', 'maize', 'sugarcane'],
  },
  {
    id: 'p2',
    name: 'Aphids',
    type: 'pest' as const,
    riskLevel: 'medium' as const,
    symptoms: ['Curling of leaves', 'Stunted growth', 'Honeydew secretion', 'Black sooty mold'],
    prevention: ['Encourage natural predators', 'Avoid excess nitrogen', 'Regular monitoring'],
    treatment: ['Spray neem oil', 'Apply Imidacloprid', 'Use yellow sticky traps'],
    affectedCrops: ['wheat', 'mustard', 'potato', 'vegetables'],
  },
  {
    id: 'd1',
    name: 'Powdery Mildew',
    type: 'disease' as const,
    riskLevel: 'medium' as const,
    symptoms: ['White powdery spots on leaves', 'Yellowing leaves', 'Premature leaf fall'],
    prevention: ['Proper spacing', 'Good air circulation', 'Avoid overhead irrigation'],
    treatment: ['Apply Sulphur dust', 'Spray Carbendazim', 'Use Trichoderma'],
    affectedCrops: ['wheat', 'vegetables', 'mango', 'grapes'],
  },
  {
    id: 'd2',
    name: 'Bacterial Leaf Blight',
    type: 'disease' as const,
    riskLevel: 'high' as const,
    symptoms: ['Water-soaked lesions', 'Yellow to white streaks', 'Wilting of leaves'],
    prevention: ['Use certified seeds', 'Balanced fertilization', 'Avoid field flooding'],
    treatment: ['Apply Streptocycline', 'Use copper-based fungicides', 'Remove infected plants'],
    affectedCrops: ['rice', 'cotton', 'tomato'],
  },
];

export function getWaterRecommendation(cropType: string, soilType: string, fieldSize: number, fieldUnit: string = 'acre'): {
  dailyWater: number;
  irrigationInterval: number;
  bestTime: string;
  notes: string[];
} {
  const crop = CROP_TYPES.find(c => c.value === cropType);
  const soil = SOIL_TYPES.find(s => s.value === soilType);
  
  // Convert area to acres for standard calculation
  let areaInAcres = fieldSize;
  if (fieldUnit === 'hectare') areaInAcres = fieldSize * 2.47105;
  if (fieldUnit === 'bigha') areaInAcres = fieldSize * 0.617; // Common standardized bigha

  // Base water requirement per acre per day (Liters)
  let baseWater = 4000; 
  let interval = 3; // days
  
  // Adjust by crop water need (approximating Crop Coefficient Kc)
  if (crop?.waterNeed === 'high') {
    baseWater = 6500;
    interval = 2;
  } else if (crop?.waterNeed === 'low') {
    baseWater = 2500;
    interval = 5;
  }
  
  // Adjust by soil retention capability
  if (soil?.value === 'sandy') {
    baseWater *= 1.4; // High percolation, needs more frequent watering
    interval = Math.max(1, interval - 2);
  } else if (soil?.value === 'clay') {
    baseWater *= 0.7; // High retention, needs less frequent watering
    interval += 2;
  } else if (soil?.value === 'loamy' || soil?.value === 'alluvial') {
    baseWater *= 0.9; // Good retention
  }
  
  // Calculate final total volume per irrigation event, then convert to daily average if needed
  // For dashboard, we show daily average but also interval. 
  const totalWaterPerDay = Math.round(baseWater * areaInAcres);
  
  return {
    dailyWater: totalWaterPerDay,
    irrigationInterval: interval,
    bestTime: 'Early morning (5-7 AM) or Evening (6-8 PM)',
    notes: [
      `Total water requirement: ${(totalWaterPerDay * interval).toLocaleString()} Liters every ${interval} days`,
      'Avoid watering during peak sun hours (11 AM - 4 PM)',
      'Check soil moisture depth before irrigation',
      'Reduce water volume by 40% during rainy days',
      crop?.waterNeed === 'high' ? 'This crop is highly sensitive to water stress' : 'Allow top 2 inches of soil to dry between waterings'
    ]
  };
}

export function getFertilizerRecommendation(cropType: string, soilType: string, fieldSize: number): {
  name: string;
  quantity: number;
  unit: string;
  frequency: string;
  applicationMethod: string;
}[] {
  const recommendations = [
    {
      name: 'Urea (यूरिया)',
      quantity: Math.round(50 * fieldSize),
      unit: 'kg',
      frequency: 'Split into 3 doses during growth stages',
      applicationMethod: 'Broadcasting or band placement'
    },
    {
      name: 'DAP (डीएपी)',
      quantity: Math.round(25 * fieldSize),
      unit: 'kg',
      frequency: 'Apply at sowing time',
      applicationMethod: 'Mix with soil before sowing'
    },
    {
      name: 'Potash (पोटाश)',
      quantity: Math.round(20 * fieldSize),
      unit: 'kg',
      frequency: 'Apply in 2 splits',
      applicationMethod: 'Side dressing near roots'
    },
    {
      name: 'Organic Manure (गोबर की खाद)',
      quantity: Math.round(2 * fieldSize),
      unit: 'tonnes',
      frequency: 'Apply 15-20 days before sowing',
      applicationMethod: 'Spread evenly and mix with soil'
    }
  ];
  
  return recommendations;
}
