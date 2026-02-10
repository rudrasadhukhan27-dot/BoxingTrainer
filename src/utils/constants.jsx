// src/utils/constants.jsx

export const COLORS = {
  bg: "#000000",
  primary: "#8E1616",
  secondary: "#261FB3",
  textMain: "#FBE4D6",
  textMuted: "#F8EEDF",
  primaryGradient: "linear-gradient(to bottom right, #8E1616, #6B1010)",
  bgGradient: "linear-gradient(to bottom right, #000000, #000000)",
  glowSecondary: "rgba(38, 31, 179, 0.5)",
  glowPrimary: "rgba(142, 22, 22, 0.4)"
};

// Add this to constants.jsx
export const SPEED_SETTINGS = {
  comboStep: {
    beginner: 1800,
    intermediate: 1200,
    advanced: 600
  },
  drillInterval: {
    beginner: 1800,
    intermediate: 1200,
    advanced: 800
  }
};

// Tailwind class mappings
export const TW_CLASSES = {
  // Text
  textMain: 'text-boxing-cream',
  textMuted: 'text-boxing-cream-light',
  textPrimary: 'text-boxing-red',
  textSecondary: 'text-boxing-blue',
  
  // Backgrounds
  bgPrimary: 'bg-boxing-red',
  bgSecondary: 'bg-boxing-blue',
  bgGradientPrimary: 'bg-gradient-to-br from-[#8E1616] to-[#6B1010]',
  bgGradientSecondary: 'bg-gradient-to-br from-[#261FB3] to-[#1A1499]',
  bgGradientPage: 'bg-gradient-to-br from-black via-gray-900 to-black',
  
  // Components
  buttonPrimary: 'btn-gradient-primary',
  buttonSecondary: 'btn-gradient-secondary',
  cardPrimary: 'card-primary',
  cardSecondary: 'card-secondary',
};

// Common style combinations
export const APP_STYLES = {
  page: 'min-h-screen bg-gradient-to-br from-black via-gray-900 to-black p-6',
  title: 'text-4xl font-bold text-gradient-primary text-center mb-2',
  subtitle: 'text-boxing-cream-light text-center mb-8',
  card: 'card-primary mb-6',
  button: {
    primary: 'btn-gradient-primary w-full py-4 rounded-lg font-bold text-xl',
    secondary: 'btn-gradient-secondary w-full py-4 rounded-lg font-bold text-xl',
  }
};

// DRILL CATEGORIES (for setup/display purposes)
export const footworkDrills = [
  { id: 1, name: 'Ladder Drills', duration: 300 },
  { id: 2, name: 'Shadow Boxing', duration: 180 },
  // Add more...
];

export const headMovementDrills = [
  { id: 1, name: 'Bobbing & Weaving', duration: 120 },
  { id: 2, name: 'Slipping Drills', duration: 180 },
  // Add more...
];

// ACTUAL MOVEMENTS TO CALL OUT DURING DRILLS
export const footworkMovements = [
  'Step F',    // Step Forward
  'Step B',    // Step Back
  'Step L',    // Step Left
  'Step R',    // Step Right
  'P left',    // Pivot left
  'P right',   // Pivot right
  'Shift',     // Shift weight
  'L step',    // Lateral step
  'SP L',      // Sidestep left
  'SP R',      // Sidestep right
];

export const headMovementMovements = [
  'Slip L',     // Slip left
  'Slip R',     // Slip right
  'Duck',       // Duck
  'Roll',       // Roll
  'Bob weave',  // Bob and weave
  'Step back',  // Step back
  'Pull',       // Pull back
];

// ADDED: Head Movement Callout Function
export const getHeadMovementCallout = (move) => {
  const callouts = {
    'Slip L': 'Slip Left',
    'Slip R': 'Slip Right',
    'Duck': 'Duck',
    'Roll': 'Roll',
    'Bob weave': 'Bob and Weave',
    'Step back': 'Step Back',
    'Pull': 'Pull Back',
  };
  return callouts[move] || move;
};

// Mixed movements for mixed selection
export const mixedMovements = [
  ...footworkMovements,
  ...headMovementMovements
];

// Helper function to get readable names for callouts
export const getMovementCallout = (movement) => {
  const calloutMap = {
    // Footwork movements
    'Step F': 'Step forward',
    'Step B': 'Step back',
    'Step L': 'Step left',
    'Step R': 'Step right',
    'P left': 'Pivot left',
    'P right': 'Pivot right',
    'Shift': 'Shift',
    'L step': 'Lateral step',
    'SP L': 'Sidestep left',
    'SP R': 'Sidestep right',
    
    // Head movement movements
    'Slip L': 'Slip left',
    'Slip R': 'Slip right',
    'Duck': 'Duck',
    'Roll': 'Roll',
    'Bob weave': 'Bob and weave',
    'Step back': 'Step back',
    'Pull': 'Pull back',
  };
  
  return calloutMap[movement] || movement;
};

// ========== COMBO TRAINER INTEGRATION ========== //

// COMBO DATA (exported from ComboTrainer)
export const comboData = {
  beginner: [
    { name: "1-2", steps: ["1", "2"] },
    { name: "1-1-2", steps: ["1", "1", "2"] },
    { name: "1-2-3", steps: ["1", "2", "3"] },
    { name: "1-2-1", steps: ["1", "2", "1"] },
    { name: "2-3-2", steps: ["2", "3", "2"] },
    { name: "1-2-Slip Right", steps: ["1", "2", "Slip Right"] },
    { name: "1-2-3-Slip Left", steps: ["1", "2", "3", "Slip Left"] },
    { name: "1-2-Step Back", steps: ["1", "2", "Step Back"] },
    { name: "2-1-1", steps: ["2", "1", "1"] },
    { name: "1-2-Pivot Left", steps: ["1", "2", "Pivot Left"] },
    { name: "1-1-2-3", steps: ["1", "1", "2", "3"] },
    { name: "1-2-Duck", steps: ["1", "2", "Duck"] },
    { name: "3B-2-3", steps: ["3B", "2", "3"] },
    { name: "1-2-3B-3", steps: ["1", "2", "3B", "3"] }
  ],
  intermediate: [
    { name: "1-6-3-2", steps: ["1", "6", "3", "2"] },
    { name: "1-2-5-2", steps: ["1", "2", "5", "2"] },
    { name: "1-2-3-Slip Right-2-3", steps: ["1", "2", "3", "Slip Right", "2", "3"] },
    { name: "2-3-Roll Left-6-3", steps: ["2", "3", "Roll Left", "6", "3"] },
    { name: "1-2-3-Step Left-4", steps: ["1", "2", "3", "Step Left", "4"] },
    { name: "1-2-3-2-Duck-6", steps: ["1", "2", "3", "2", "Duck", "6"] },
    { name: "3-2-3-Bob", steps: ["3", "2", "3", "Bob"] },
    { name: "1-Slip Right-2-3-2", steps: ["1", "Slip Right", "2", "3", "2"] },
    { name: "2-3-2-Pivot Right", steps: ["2", "3", "2", "Pivot Right"] },
    { name: "1-2-5-6-3", steps: ["1", "2", "5", "6", "3"] },
    { name: "2B-3B-2-3", steps: ["2B", "3B", "2", "3"] },
    { name: "1-2-5B-6B-3", steps: ["1", "2", "5B", "6B", "3"] }
  ],
  advanced: [
    { name: "1-2-Slip Left-3-6-4", steps: ["1", "2", "Slip Left", "3", "6", "4"] },
    { name: "1-6-3-2-Slip Right-5-2", steps: ["1", "6", "3", "2", "Slip Right", "5", "2"] },
    { name: "2-Roll Left-3-Slip Right-6-3-2", steps: ["2", "Roll Left", "3", "Slip Right", "6", "3", "2"] },
    { name: "1-Slip Right-2-Bob-3-6-Step Left-4", steps: ["1", "Slip Right", "2", "Bob", "3", "6", "Step Left", "4"] },
    { name: "3-2-3-Duck-5-6-Pivot Left", steps: ["3", "2", "3", "Duck", "5", "6", "Pivot Left"] },
    { name: "1-2-3-Weave Right-4-5-6", steps: ["1", "2", "3", "Weave Right", "4", "5", "6"] },
    { name: "Slip Left-3-2-5-Slip Right-2-3", steps: ["Slip Left", "3", "2", "5", "Slip Right", "2", "3"] },
    { name: "1-2-Pull Back-1-2-3-2", steps: ["1", "2", "Pull Back", "1", "2", "3", "2"] },
    { name: "2-3-2-Roll Right-6-3-Pivot Left-2", steps: ["2", "3", "2", "Roll Right", "6", "3", "Pivot Left", "2"] },
    { name: "3B-3-2B-2-5-6", steps: ["3B", "3", "2B", "2", "5", "6"] },
    { name: "1-2-3B-Bob-5B-6B-3", steps: ["1", "2", "3B", "Bob", "5B", "6B", "3"] },
    { name: "2B-3B-Weave Left-4B-5-6-2", steps: ["2B", "3B", "Weave Left", "4B", "5", "6", "2"] }
  ]
};

// VOICE CALLOUTS for combos
export const voiceCallouts = {
  "1": "Jab", "2": "Cross", "3": "Lead Hook", "4": "Rear Hook", "5": "Lead Uppercut", "6": "Rear Uppercut",
  "3B": "Lead Hook Body", "4B": "Rear Hook Body", "5B": "Lead Uppercut Body", "6B": "Rear Uppercut Body", "2B": "Cross Body",
  "Slip Right": "Slip Right", "Slip Left": "Slip Left",
  "Duck": "Duck", "Bob": "Weave", 
  "Weave Right": "Weave Right", "Weave Left": "Weave Left",
  "Roll Right": "Roll Right", "Roll Left": "Roll Left",
  "Step Back": "Step Back", "Step Left": "Step Left", "Step Right": "Step Right",
  "Pivot Left": "Pivot Left", "Pivot Right": "Pivot Right", "Pull Back": "Pull Back"
};

// Helper functions for combos
export const selectRandomCombo = (level) => {
  const availableCombos = comboData[level] || comboData.beginner;
  return availableCombos[Math.floor(Math.random() * availableCombos.length)];
};

export const getPunchSide = (step) => {
  if (['1', '3', '5', '3B', '5B'].includes(step)) return 'left';
  if (['2', '4', '6', '2B', '4B', '6B'].includes(step)) return 'right';
  return 'center';
};

export const isBodyShot = (s) => s && s.includes('B');
export const isPunch = (s) => ['1', '2', '3', '4', '5', '6', '3B', '4B', '5B', '6B', '2B'].includes(s);
export const isDefense = (s) => s && (s.includes('Slip') || s.includes('Duck') || s.includes('Roll') || s.includes('Bob') || s.includes('Weave'));
export const isFootwork = (s) => s && (s.includes('Step') || s.includes('Pivot') || s.includes('Pull'));