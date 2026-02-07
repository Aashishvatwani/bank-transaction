// Element Theme System for The Aetherium

export type ElementType = 'fire' | 'water' | 'earth' | 'electric';

export interface ElementTheme {
  name: string;
  icon: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  glowColor: string;
  particleColors: string[];
  backgroundGradient: string;
}

export const elementThemes: Record<ElementType, ElementTheme> = {
  fire: {
    name: 'Fire',
    icon: '🔥',
    primaryColor: '#ff4d00',
    secondaryColor: '#ff8c00',
    accentColor: '#ffcc00',
    glowColor: 'rgba(255, 77, 0, 0.6)',
    particleColors: ['#ff4d00', '#ff8c00', '#ffcc00', '#ff3300'],
    backgroundGradient: 'radial-gradient(ellipse at center, rgba(255, 77, 0, 0.15) 0%, rgba(20, 10, 5, 0.95) 70%)',
  },
  water: {
    name: 'Water',
    icon: '💧',
    primaryColor: '#00b4d8',
    secondaryColor: '#0077b6',
    accentColor: '#90e0ef',
    glowColor: 'rgba(0, 180, 216, 0.6)',
    particleColors: ['#00b4d8', '#0077b6', '#90e0ef', '#48cae4'],
    backgroundGradient: 'radial-gradient(ellipse at center, rgba(0, 180, 216, 0.15) 0%, rgba(5, 15, 25, 0.95) 70%)',
  },
  earth: {
    name: 'Earth',
    icon: '🌿',
    primaryColor: '#2dc653',
    secondaryColor: '#1a7431',
    accentColor: '#80ed99',
    glowColor: 'rgba(45, 198, 83, 0.6)',
    particleColors: ['#2dc653', '#1a7431', '#80ed99', '#38b000'],
    backgroundGradient: 'radial-gradient(ellipse at center, rgba(45, 198, 83, 0.15) 0%, rgba(10, 20, 10, 0.95) 70%)',
  },
  electric: {
    name: 'Electric',
    icon: '⚡',
    primaryColor: '#9d4edd',
    secondaryColor: '#7b2cbf',
    accentColor: '#c77dff',
    glowColor: 'rgba(157, 78, 221, 0.6)',
    particleColors: ['#9d4edd', '#7b2cbf', '#c77dff', '#e0aaff'],
    backgroundGradient: 'radial-gradient(ellipse at center, rgba(157, 78, 221, 0.15) 0%, rgba(15, 10, 25, 0.95) 70%)',
  },
};

// Periodic Table Data (subset for gallery)
export interface Element {
  symbol: string;
  name: string;
  atomicNumber: number;
  category: string;
  color: string;
}

export const periodicElements: Element[] = [
  { symbol: 'H', name: 'Hydrogen', atomicNumber: 1, category: 'nonmetal', color: '#ff6b6b' },
  { symbol: 'He', name: 'Helium', atomicNumber: 2, category: 'noble-gas', color: '#c77dff' },
  { symbol: 'Li', name: 'Lithium', atomicNumber: 3, category: 'alkali', color: '#ff922b' },
  { symbol: 'Be', name: 'Beryllium', atomicNumber: 4, category: 'alkaline', color: '#ffd43b' },
  { symbol: 'B', name: 'Boron', atomicNumber: 5, category: 'metalloid', color: '#69db7c' },
  { symbol: 'C', name: 'Carbon', atomicNumber: 6, category: 'nonmetal', color: '#868e96' },
  { symbol: 'N', name: 'Nitrogen', atomicNumber: 7, category: 'nonmetal', color: '#74c0fc' },
  { symbol: 'O', name: 'Oxygen', atomicNumber: 8, category: 'nonmetal', color: '#ff8787' },
  { symbol: 'F', name: 'Fluorine', atomicNumber: 9, category: 'halogen', color: '#63e6be' },
  { symbol: 'Ne', name: 'Neon', atomicNumber: 10, category: 'noble-gas', color: '#da77f2' },
  { symbol: 'Na', name: 'Sodium', atomicNumber: 11, category: 'alkali', color: '#ffa94d' },
  { symbol: 'Mg', name: 'Magnesium', atomicNumber: 12, category: 'alkaline', color: '#ffe066' },
  { symbol: 'Al', name: 'Aluminum', atomicNumber: 13, category: 'post-transition', color: '#a9e34b' },
  { symbol: 'Si', name: 'Silicon', atomicNumber: 14, category: 'metalloid', color: '#748ffc' },
  { symbol: 'P', name: 'Phosphorus', atomicNumber: 15, category: 'nonmetal', color: '#f783ac' },
  { symbol: 'S', name: 'Sulfur', atomicNumber: 16, category: 'nonmetal', color: '#ffd43b' },
  { symbol: 'Cl', name: 'Chlorine', atomicNumber: 17, category: 'halogen', color: '#66d9e8' },
  { symbol: 'Ar', name: 'Argon', atomicNumber: 18, category: 'noble-gas', color: '#b197fc' },
  { symbol: 'Fe', name: 'Iron', atomicNumber: 26, category: 'transition', color: '#868e96' },
  { symbol: 'Cu', name: 'Copper', atomicNumber: 29, category: 'transition', color: '#f76707' },
  { symbol: 'Zn', name: 'Zinc', atomicNumber: 30, category: 'transition', color: '#fab005' },
  { symbol: 'Ag', name: 'Silver', atomicNumber: 47, category: 'transition', color: '#ced4da' },
  { symbol: 'Au', name: 'Gold', atomicNumber: 79, category: 'transition', color: '#ffd43b' },
  { symbol: 'Hg', name: 'Mercury', atomicNumber: 80, category: 'transition', color: '#dee2e6' },
];

// Chemical reactions for the lab
export interface ChemicalReaction {
  name: string;
  reactants: string[];
  product: string;
  color: string;
  vaporColor: string;
}

export const reactions: ChemicalReaction[] = [
  { name: 'Acid-Base', reactants: ['HCl', 'NaOH'], product: 'NaCl + H₂O', color: '#00b4d8', vaporColor: '#90e0ef' },
  { name: 'Combustion', reactants: ['CH₄', 'O₂'], product: 'CO₂ + H₂O', color: '#ff4d00', vaporColor: '#ff8c00' },
  { name: 'Synthesis', reactants: ['H₂', 'O₂'], product: 'H₂O', color: '#74c0fc', vaporColor: '#a5d8ff' },
  { name: 'Decomposition', reactants: ['H₂O₂'], product: 'H₂O + O₂', color: '#2dc653', vaporColor: '#80ed99' },
];
