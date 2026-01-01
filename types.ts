// Fix: Import React to resolve the 'Cannot find namespace React' error in TypeScript
import React from 'react';

export interface Product {
  id: string;
  name: string;
  category: 'Industrial' | 'Food-Grade' | 'Pharmaceutical' | 'Bleaching & Cleaning';
  description: string;
  useCases: string[];
}

export interface Industry {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
}

export interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export type Page = 'home' | 'about' | 'products' | 'industries' | 'contact';