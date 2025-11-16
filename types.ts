// Fix: Import ElementType from react to resolve namespace error.
import type { ElementType } from 'react';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'User';
  status: 'Active' | 'Inactive';
  lastLogin: string;
  avatar?: string;
}

export interface Product {
  id: number;
  name:string;
  category: string;
  price: number;
  stock: number;
  imageUrl: string;
}

export interface StatCard {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  // Fix: Use ElementType instead of React.ElementType
  icon: ElementType;
}
