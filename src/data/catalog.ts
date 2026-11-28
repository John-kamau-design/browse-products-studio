export type CategoryFilter =
  | 'All'
  | 'Home & Living'
  | 'Kitchen & Dining'
  | 'Beauty & Care'
  | 'Fashion & Gear';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export interface CatalogProduct {
  id: string;
  title: string;
  merchant: string;
  corridor: string;
  category: Exclude<CategoryFilter, 'All'>;
  priceKsh: number;
  compareAtKsh?: number;
  variantLabel: string;
  badge?: string;
  rating: number;
  accentFrom: string;
  accentTo: string;
  iconKind: 'chair' | 'kitchen' | 'care' | 'bag' | 'lamp' | 'organizer';
  imageUrl: string;
  routeForgeUrl?: string;
}

export const ROUTEFORGE_BASE_URL = 'https://routeforge.co.ke';

export const CATEGORIES: CategoryFilter[] = [
  'All',
  'Home & Living',
  'Kitchen & Dining',
  'Beauty & Care',
  'Fashion & Gear',
];

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 'prod-01',
    title: 'Inflatable Reclining Lounge Chair',
    merchant: 'Urban Living Hub',
    corridor: 'Metro North',
    category: 'Home & Living',
    priceKsh: 3450,
    compareAtKsh: 4100,
    variantLabel: 'Warm Espresso · Compact Fold',
    badge: 'Top Pick',
    rating: 4.8,
    accentFrom: '#22c55e',
    accentTo: '#15803d',
    iconKind: 'chair',
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
    routeForgeUrl: 'https://routeforge.co.ke',
  },
  {
    id: 'prod-02',
    title: 'Modular Bamboo Spice & Jar Rack',
    merchant: 'Craft Kitchen Studio',
    corridor: 'Central Core',
    category: 'Kitchen & Dining',
    priceKsh: 1850,
    variantLabel: '3-Tier · Natural Finish',
    badge: 'Fast Dispatch',
    rating: 4.9,
    accentFrom: '#34d399',
    accentTo: '#059669',
    iconKind: 'kitchen',
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=80',
    routeForgeUrl: 'https://routeforge.co.ke',
  },
  {
    id: 'prod-03',
    title: 'Botanical Shea & Aloe Hydration Set',
    merchant: 'Verde Apothecary',
    corridor: 'Metro West',
    category: 'Beauty & Care',
    priceKsh: 1490,
    compareAtKsh: 1750,
    variantLabel: '250ml Duo · Sensitive Safe',
    badge: 'Bundle',
    rating: 4.7,
    accentFrom: '#2dd4bf',
    accentTo: '#0f766e',
    iconKind: 'care',
    imageUrl: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=900&q=80',
    routeForgeUrl: 'https://routeforge.co.ke',
  },
  {
    id: 'prod-04',
    title: 'Structured Canvas Commuter Pack',
    merchant: 'Northline Outfitters',
    corridor: 'Metro North',
    category: 'Fashion & Gear',
    priceKsh: 2900,
    variantLabel: 'Forest Slate · 15" Sleeve',
    rating: 4.6,
    accentFrom: '#4ade80',
    accentTo: '#166534',
    iconKind: 'bag',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
    routeForgeUrl: 'https://routeforge.co.ke',
  },
  {
    id: 'prod-05',
    title: 'Rechargeable Warm Desk & Bedside Lamp',
    merchant: 'Urban Living Hub',
    corridor: 'Central Core',
    category: 'Home & Living',
    priceKsh: 1650,
    variantLabel: '3-Step Dimmer · USB-C',
    badge: 'New Arrival',
    rating: 4.8,
    accentFrom: '#10b981',
    accentTo: '#047857',
    iconKind: 'lamp',
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
    routeForgeUrl: 'https://routeforge.co.ke',
  },
  {
    id: 'prod-06',
    title: 'Stackable Pantry Storage Canisters (4-Pc)',
    merchant: 'Craft Kitchen Studio',
    corridor: 'Metro South',
    category: 'Kitchen & Dining',
    priceKsh: 2200,
    compareAtKsh: 2600,
    variantLabel: 'Airtight Seal · Clear Matte',
    rating: 4.9,
    accentFrom: '#6ee7b7',
    accentTo: '#059669',
    iconKind: 'organizer',
    imageUrl: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=900&q=80',
    routeForgeUrl: 'https://routeforge.co.ke',
  },
  {
    id: 'prod-07',
    title: 'Velvet-Trim Loungewear Two-Piece Set',
    merchant: 'Atelier Softwear',
    corridor: 'Metro West',
    category: 'Fashion & Gear',
    priceKsh: 2450,
    variantLabel: 'Plum Dusk · Sizes S–XL',
    badge: 'Limited',
    rating: 4.7,
    accentFrom: '#34d399',
    accentTo: '#115e59',
    iconKind: 'bag',
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    routeForgeUrl: 'https://routeforge.co.ke',
  },
  {
    id: 'prod-08',
    title: 'Foldable Under-Bed Linen Organizer',
    merchant: 'Urban Living Hub',
    corridor: 'Metro South',
    category: 'Home & Living',
    priceKsh: 1250,
    variantLabel: 'Breathable Weave · 2-Pack',
    rating: 4.5,
    accentFrom: '#22c55e',
    accentTo: '#065f46',
    iconKind: 'organizer',
    imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80',
    routeForgeUrl: 'https://routeforge.co.ke',
  },
];