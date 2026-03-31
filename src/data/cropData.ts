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
  { value: 'alluvial', label: 'Alluvial Soil (जलोढ़ मिट्टी)', crops: ['rice', 'wheat', 'sugarcane', 'maize'] },
  { value: 'black', label: 'Black Soil (काली मिट्टी)', crops: ['cotton', 'soybean', 'groundnut', 'wheat'] },
  { value: 'red', label: 'Red Soil (लाल मिट्टी)', crops: ['groundnut', 'potato', 'millets', 'pulses'] },
  { value: 'laterite', label: 'Laterite Soil (लैटेराइट)', crops: ['tea', 'coffee', 'cashew', 'rubber'] },
  { value: 'sandy', label: 'Sandy Soil (बालू मिट्टी)', crops: ['groundnut', 'millets', 'mustard'] },
  { value: 'clay', label: 'Clay Soil (चिकनी मिट्टी)', crops: ['rice', 'wheat', 'jute'] },
  { value: 'loamy', label: 'Loamy Soil (दोमट मिट्टी)', crops: ['vegetables', 'fruits', 'wheat', 'pulses'] },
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

export function getWaterRecommendation(cropType: string, soilType: string, fieldSize: number): {
  dailyWater: number;
  irrigationInterval: number;
  bestTime: string;
  notes: string[];
} {
  const crop = CROP_TYPES.find(c => c.value === cropType);
  const soil = SOIL_TYPES.find(s => s.value === soilType);
  
  let baseWater = 500; // liters per acre
  let interval = 3; // days
  
  if (crop?.waterNeed === 'high') {
    baseWater = 800;
    interval = 2;
  } else if (crop?.waterNeed === 'low') {
    baseWater = 300;
    interval = 5;
  }
  
  if (soil?.value === 'sandy') {
    baseWater *= 1.3;
    interval = Math.max(1, interval - 1);
  } else if (soil?.value === 'clay') {
    baseWater *= 0.8;
    interval += 1;
  }
  
  return {
    dailyWater: Math.round(baseWater * fieldSize),
    irrigationInterval: interval,
    bestTime: 'Early morning (6-8 AM) or Evening (5-7 PM)',
    notes: [
      'Avoid watering during peak sun hours',
      'Check soil moisture before irrigation',
      'Reduce water during rainy season',
      crop?.waterNeed === 'high' ? 'This crop needs consistent moisture' : 'Allow soil to dry between waterings'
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
