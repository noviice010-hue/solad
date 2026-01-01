
import React from 'react';
import { Product, Industry, Service } from './types';

export const COMPANY_NAME = "Solag Allied Chemicals Limited";
export const CAC_REG = "RC 1444154";
export const FOUNDED_YEAR = 2017;
export const ADDRESS = "Plot 196–198 Apapa-Oshodi Expressway, Ilasamaja, Lagos, Nigeria";
export const PHONE_NUMBERS = ["+234 800 000 0000", "+234 812 345 6789"];
export const EMAIL_ADDRESSES = ["info@solagchemicals.com", "sales@solagchemicals.com"];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Caustic Soda (Sodium Hydroxide)',
    category: 'Industrial',
    description: 'Highly versatile alkali used in various industrial processes.',
    useCases: ['Soap and detergent manufacturing', 'Water treatment', 'Paper production']
  },
  {
    id: '2',
    name: 'Citric Acid',
    category: 'Food-Grade',
    description: 'Natural preservative and flavor enhancer for the food and beverage industry.',
    useCases: ['Soft drink production', 'Food preservation', 'Confectionery']
  },
  {
    id: '3',
    name: 'Ascorbic Acid (Vitamin C)',
    category: 'Pharmaceutical',
    description: 'High-purity pharmaceutical grade Vitamin C for supplement formulation.',
    useCases: ['Pharmaceutical supplements', 'Food fortification', 'Cosmetics']
  },
  {
    id: '4',
    name: 'Sodium Hypochlorite',
    category: 'Bleaching & Cleaning',
    description: 'Powerful disinfectant and bleaching agent for commercial and industrial use.',
    useCases: ['Surface disinfection', 'Water purification', 'Textile bleaching']
  },
  {
    id: '5',
    name: 'Sulphuric Acid',
    category: 'Industrial',
    description: 'Mineral acid composed of the elements sulfur, oxygen and hydrogen.',
    useCases: ['Fertilizer manufacturing', 'Petroleum refining', 'Wastewater processing']
  }
];

export const INDUSTRIES: Industry[] = [
  {
    id: 'mfg',
    name: 'Manufacturing',
    description: 'Providing essential chemical raw materials for textiles, soap, and plastic industries.',
    imageUrl: 'https://picsum.photos/seed/factory1/800/600'
  },
  {
    id: 'fnb',
    name: 'Food & Beverage',
    description: 'Certified food-grade additives and preservatives for safe consumption.',
    imageUrl: 'https://picsum.photos/seed/food1/800/600'
  },
  {
    id: 'pharma',
    name: 'Pharmaceuticals',
    description: 'High-purity active ingredients and excipients for medicine production.',
    imageUrl: 'https://picsum.photos/seed/pharma1/800/600'
  },
  {
    id: 'cleaning',
    name: 'Cleaning & Sanitation',
    description: 'Bleaching agents and industrial detergents for hygiene services.',
    imageUrl: 'https://picsum.photos/seed/cleaning1/800/600'
  }
];
