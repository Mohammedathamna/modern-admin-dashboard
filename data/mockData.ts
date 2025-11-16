
import type { User, Product } from '../types';

export const mockUsers: User[] = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com', role: 'Admin', status: 'Active', lastLogin: '2023-10-27 10:00', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d' },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', role: 'Editor', status: 'Active', lastLogin: '2023-10-27 09:45', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
  { id: 3, name: 'Sam Wilson', email: 'sam.wilson@example.com', role: 'User', status: 'Inactive', lastLogin: '2023-10-25 14:20', avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d' },
  { id: 4, name: 'Alice Johnson', email: 'alice.j@example.com', role: 'User', status: 'Active', lastLogin: '2023-10-27 11:05', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026706d' },
  { id: 5, name: 'Bob Brown', email: 'bob.brown@example.com', role: 'Editor', status: 'Inactive', lastLogin: '2023-10-26 18:00', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026708d' },
  { id: 6, name: 'Charlie Davis', email: 'charlie.d@example.com', role: 'Admin', status: 'Active', lastLogin: '2023-10-27 08:30', avatar: 'https://i.pravatar.cc/150?u=a042581f4e2902670ad' },
  { id: 7, name: 'Diana Miller', email: 'diana.m@example.com', role: 'User', status: 'Active', lastLogin: '2023-10-27 12:00', avatar: 'https://i.pravatar.cc/150?u=a042581f4e2902670bd' },
];

export const mockProducts: Product[] = [
  { id: 1, name: 'Quantum Laptop', category: 'Electronics', price: 1200, stock: 35, imageUrl: 'https://picsum.photos/seed/laptop/400/300' },
  { id: 2, name: 'Acoustic Guitar', category: 'Music', price: 300, stock: 50, imageUrl: 'https://picsum.photos/seed/guitar/400/300' },
  { id: 3, name: 'Ergonomic Chair', category: 'Furniture', price: 250, stock: 75, imageUrl: 'https://picsum.photos/seed/chair/400/300' },
  { id: 4, name: 'Smart Watch', category: 'Electronics', price: 450, stock: 120, imageUrl: 'https://picsum.photos/seed/watch/400/300' },
  { id: 5, name: 'Gourmet Coffee Beans', category: 'Groceries', price: 25, stock: 200, imageUrl: 'https://picsum.photos/seed/coffee/400/300' },
  { id: 6, name: 'Yoga Mat', category: 'Sports', price: 40, stock: 150, imageUrl: 'https://picsum.photos/seed/yoga/400/300' },
  { id: 7, name: 'Wireless Headphones', category: 'Electronics', price: 150, stock: 90, imageUrl: 'https://picsum.photos/seed/headphones/400/300' },
  { id: 8, name: 'Modern Desk Lamp', category: 'Furniture', price: 80, stock: 60, imageUrl: 'https://picsum.photos/seed/lamp/400/300' },
];
