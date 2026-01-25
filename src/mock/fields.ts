export const fieldsData = [
  {
    id: '1',
    name: 'North Field',
    crop: 'Wheat',
    size: '5.2 acres',
    lastUpdate: '2 days ago',
    ndvi: 0.78,
    status: 'Healthy',
    soilProperties: {
      ph: 7.2,
      organicCarbon: 0.65,
      clay: 28,
    },
    recentActivity: [
      { date: '15 Sep', activity: 'Irrigation applied' },
      { date: '12 Sep', activity: 'Fertilizer - DAP 50kg' },
      { date: '8 Sep', activity: 'Pest monitoring' },
    ],
    ndviHistory: [
      { date: '13 Sep', value: 0.76 },
      { date: '14 Sep', value: 0.77 },
      { date: '15 Sep', value: 0.78 },
      { date: '16 Sep', value: 0.79 },
      { date: '17 Sep', value: 0.78 },
    ],
  },
  {
    id: '2',
    name: 'South Field',
    crop: 'Rice',
    size: '3.8 acres',
    lastUpdate: '1 day ago',
    ndvi: 0.82,
    status: 'Excellent',
    soilProperties: {
      ph: 6.8,
      organicCarbon: 0.58,
      clay: 32,
    },
    recentActivity: [
      { date: '16 Sep', activity: 'Pest spray applied' },
      { date: '14 Sep', activity: 'Water level check' },
      { date: '10 Sep', activity: 'Urea application' },
    ],
    ndviHistory: [
      { date: '13 Sep', value: 0.80 },
      { date: '14 Sep', value: 0.81 },
      { date: '15 Sep', value: 0.82 },
      { date: '16 Sep', value: 0.83 },
      { date: '17 Sep', value: 0.82 },
    ],
  },
  {
    id: '3',
    name: 'East Field',
    crop: 'Sugarcane',
    size: '7.1 acres',
    lastUpdate: '3 days ago',
    ndvi: 0.71,
    status: 'Good',
    soilProperties: {
      ph: 7.5,
      organicCarbon: 0.72,
      clay: 25,
    },
    recentActivity: [
      { date: '14 Sep', activity: 'Irrigation scheduled' },
      { date: '11 Sep', activity: 'Growth measurement' },
      { date: '7 Sep', activity: 'Fertilizer application' },
    ],
    ndviHistory: [
      { date: '13 Sep', value: 0.69 },
      { date: '14 Sep', value: 0.70 },
      { date: '15 Sep', value: 0.71 },
      { date: '16 Sep', value: 0.72 },
      { date: '17 Sep', value: 0.71 },
    ],
  },
];

export const tasksData = [
  {
    id: '1',
    title: 'Apply urea fertilizer',
    field: 'North Field',
    time: '9:00 AM',
    priority: 'high',
    status: 'pending',
  },
  {
    id: '2',
    title: 'Check for pests',
    field: 'South Field',
    time: '11:30 AM',
    priority: 'medium',
    status: 'pending',
  },
  {
    id: '3',
    title: 'Irrigation system check',
    field: 'East Field',
    time: '2:00 PM',
    priority: 'low',
    status: 'pending',
  },
];

export const cropRecommendations = [
  {
    crop: 'Wheat',
    suitability: 92,
    reasons: [
      'Soil pH is optimal (7.2)',
      'Good organic carbon content',
      'Suitable climate conditions',
      'Water availability adequate',
    ],
  },
  {
    crop: 'Rice',
    suitability: 88,
    reasons: [
      'High water retention capacity',
      'Clay content suitable',
      'Temperature range optimal',
      'Traditional crop for region',
    ],
  },
  {
    crop: 'Sugarcane',
    suitability: 75,
    reasons: [
      'Good soil structure',
      'Adequate rainfall expected',
      'Market demand steady',
      'Lower profitability margin',
    ],
  },
];

export const fertilizerPlan = {
  stages: [
    {
      stage: 'Basal',
      timing: 'At sowing',
      nutrients: { N: 40, P: 60, K: 40 },
      products: ['DAP 130kg', 'MOP 67kg'],
      warnings: ['Apply in furrows', 'Mix with soil'],
    },
    {
      stage: 'Tillering',
      timing: '21-25 days after sowing',
      nutrients: { N: 46, P: 0, K: 0 },
      products: ['Urea 100kg'],
      warnings: ['Apply after irrigation', 'Avoid during rain'],
    },
    {
      stage: 'Flowering',
      timing: '45-50 days after sowing',
      nutrients: { N: 34, P: 0, K: 20 },
      products: ['Urea 74kg', 'MOP 33kg'],
      warnings: ['Monitor soil moisture', 'Split application recommended'],
    },
  ],
  shcDate: 'Sep 5, 2024',
};