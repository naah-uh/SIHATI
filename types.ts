
export type Language = 'fr' | 'ar';

export interface Product {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  price: number;
  category: 'medication' | 'vitamin' | 'equipment' | 'lab' | 'cosmetics' | 'baby' | 'hygiene';
  requiresPrescription: boolean;
  image: string;
  brand: string;
  inStock: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipping' | 'delivered';
  date: string;
  driverName?: string;
  estimatedArrival?: string;
}

export interface Pharmacy {
  id: string;
  name: string;
  nameAr: string;
  distance: number; // km
  rating: number;
}

export interface GroundedPharmacy {
  title: string;
  uri: string;
  address?: string;
  snippets?: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}
