import { Category, Product, Testimonial } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Pavé Diamond Huggie Hoops',
    price: 398,
    category: Category.EARRINGS,
    description: 'Delicate huggie hoops adorned with ethically sourced pavé diamonds. A timeless staple for everyday elegance.',
    images: [
      'https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1630019051930-47382db95a28?q=80&w=1000&auto=format&fit=crop'
    ],
    details: ['14k Solid Gold', 'SI1 Diamond Clarity', '3mm width'],
    isBestSeller: true
  },
  {
    id: '2',
    name: 'Sapphire Tennis Bracelet',
    price: 338,
    category: Category.BRACELETS,
    description: 'A continuous line of brilliant lab-grown sapphires set in recycled solid gold.',
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515562141207-7a88bb7ce338?q=80&w=1000&auto=format&fit=crop'
    ],
    details: ['Recycled 14k Gold', '2.5ct total weight', 'Secure clasp'],
    isNew: true
  },
  {
    id: '3',
    name: 'Rolo Chain Charm Necklace',
    price: 928,
    category: Category.NECKLACES,
    description: 'Our signature rolo chain designed to be layered or worn as a statement piece.',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1627225924765-552d49cf47ad?q=80&w=1000&auto=format&fit=crop'
    ],
    details: ['Hand-polished finish', 'Adjustable length', 'Spring ring closure'],
    isBestSeller: true
  },
  {
    id: '4',
    name: 'Gemstone Mini Studs',
    price: 148,
    category: Category.EARRINGS,
    description: 'Petite studs featuring natural gemstones for a pop of subtle color.',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1629227314026-02e8bc8d8338?q=80&w=1000&auto=format&fit=crop'
    ],
    details: ['Rose Gold option', 'Conflict-free stones', 'Hypoallergenic'],
    isNew: true
  },
  {
    id: '5',
    name: 'Gold Stacking Ring',
    price: 185,
    category: Category.RINGS,
    description: 'A minimal band perfect for stacking or wearing alone for a clean, modern look.',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598560912005-59a165f856ff?q=80&w=1000&auto=format&fit=crop'
    ],
    details: ['18k Vermeil', 'Hammered texture', 'Eco-friendly packaging']
  },
  {
    id: '6',
    name: 'Moonstone Halo Pendant',
    price: 450,
    category: Category.NECKLACES,
    description: 'Captivating moonstone pendant surrounded by a halo of micro-diamonds.',
    images: [
      'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1596944210908-2782f9104748?q=80&w=1000&auto=format&fit=crop'
    ],
    details: ['Rainbow moonstone', 'Sterling silver base', '18-inch chain included']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    author: 'Sarah Mitchel',
    role: 'Creative Director',
    content: "The craftsmanship is unparalleled. I've bought pieces from luxury brands that didn't feel this personal and well-made. Lunelle has captured a certain magic in their gold work.",
    rating: 5,
    highlight: '2X Increase in confidence'
  },
  {
    id: '2',
    author: 'David Callahan',
    role: 'Fashion Stylist',
    content: "As someone who deals with jewelry daily, Lunelle's minimal approach is a breath of fresh air. It's affordable luxury that actually lasts. The gold doesn't fade, and the design is timeless.",
    rating: 5,
    highlight: '8X More compliments'
  }
];