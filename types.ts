
export enum Category {
  RINGS = 'Rings',
  NECKLACES = 'Necklaces',
  BRACELETS = 'Bracelets',
  EARRINGS = 'Earrings'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  description: string;
  images: string[];
  details: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  content: string;
  rating: number;
  highlight?: string;
}
