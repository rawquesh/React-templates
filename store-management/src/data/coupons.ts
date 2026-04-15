export interface Coupon {
  id: string;
  code: string;
  name: string;
  description: string;
  type: 'percent' | 'fixed' | 'free_shipping';
  value: number;
  minOrderAmount?: number | undefined;
  maxDiscount?: number | undefined;
  usageLimit?: number | undefined;
  usedCount: number;
  startDate: string;
  endDate: string;
  status: 'active' | 'scheduled' | 'expired' | 'paused';
  applicableTo: 'all' | 'category' | 'product';
  applicableItems?: string[];
  createdAt: string;
}

export interface Promotion {
  id: string;
  name: string;
  type: 'banners' | 'popups' | 'featured';
  status: 'active' | 'scheduled' | 'ended';
  startDate: string;
  endDate: string;
  message: string;
  cta: string;
  targetUrl?: string;
  impressions: number;
  clicks: number;
}

export const coupons: Coupon[] = [
  { id: 'cp-1', code: 'WELCOME15', name: 'New Customer Discount', description: '15% off for first-time buyers', type: 'percent', value: 15, minOrderAmount: 50, maxDiscount: 30, usageLimit: undefined, usedCount: 312, startDate: '2024-01-01T00:00:00Z', endDate: '2024-12-31T23:59:59Z', status: 'active', applicableTo: 'all', createdAt: '2023-12-15T10:00:00Z' },
  { id: 'cp-2', code: 'FREESHIP50', name: 'Free Shipping on Orders Over $50', description: 'Complimentary standard shipping on qualifying orders', type: 'free_shipping', value: 0, minOrderAmount: 50, usageLimit: undefined, usedCount: 1247, startDate: '2024-01-01T00:00:00Z', endDate: '2024-12-31T23:59:59Z', status: 'active', applicableTo: 'all', createdAt: '2023-12-20T09:00:00Z' },
  { id: 'cp-3', code: 'AUTUMN20', name: 'Autumn Collection — 20% Off', description: 'Seasonal discount on all home goods', type: 'percent', value: 20, minOrderAmount: 75, maxDiscount: 50, usageLimit: 500, usedCount: 487, startDate: '2024-09-01T00:00:00Z', endDate: '2024-11-30T23:59:59Z', status: 'expired', applicableTo: 'category', applicableItems: ['Home Goods'], createdAt: '2024-08-25T10:00:00Z' },
  { id: 'cp-4', code: 'SAVE10', name: '$10 Off Orders Over $100', description: 'Instant $10 off for orders over $100', type: 'fixed', value: 10, minOrderAmount: 100, usageLimit: undefined, usedCount: 834, startDate: '2024-06-01T00:00:00Z', endDate: '2024-12-31T23:59:59Z', status: 'active', applicableTo: 'all', createdAt: '2024-05-20T08:00:00Z' },
  { id: 'cp-5', code: 'VIP25', name: 'VIP Member Exclusive — 25% Off', description: 'Exclusive discount for gold and platinum tier members', type: 'percent', value: 25, minOrderAmount: 100, maxDiscount: 75, usageLimit: 3, usedCount: 156, startDate: '2024-10-01T00:00:00Z', endDate: '2025-03-31T23:59:59Z', status: 'active', applicableTo: 'all', createdAt: '2024-09-25T10:00:00Z' },
  { id: 'cp-6', code: 'FLASH25', name: 'Flash Sale — 25% Off Accessories', description: 'Limited-time offer on the full accessories range', type: 'percent', value: 25, minOrderAmount: undefined, maxDiscount: 40, usageLimit: 200, usedCount: 200, startDate: '2024-11-01T00:00:00Z', endDate: '2024-11-15T23:59:59Z', status: 'expired', applicableTo: 'category', applicableItems: ['Accessories'], createdAt: '2024-10-28T10:00:00Z' },
  { id: 'cp-7', code: 'HOLIDAY30', name: 'Holiday Season Kickoff — 30% Off', description: 'Celebrate the season with our biggest discount', type: 'percent', value: 30, minOrderAmount: 100, maxDiscount: 60, usageLimit: 1000, usedCount: 642, startDate: '2024-11-22T00:00:00Z', endDate: '2024-12-31T23:59:59Z', status: 'active', applicableTo: 'all', createdAt: '2024-11-15T09:00:00Z' },
  { id: 'cp-8', code: 'BUNDLE15', name: 'Buy More, Save More', description: 'Extra 15% off when you buy 3 or more items', type: 'percent', value: 15, minOrderAmount: undefined, usageLimit: undefined, usedCount: 289, startDate: '2024-08-01T00:00:00Z', endDate: '2025-01-31T23:59:59Z', status: 'active', applicableTo: 'all', createdAt: '2024-07-25T08:00:00Z' },
];

export const promotions: Promotion[] = [
  { id: 'promo-1', name: 'Holiday Sale Banner', type: 'banners', status: 'active', startDate: '2024-11-22T00:00:00Z', endDate: '2024-12-31T23:59:59Z', message: 'Holiday Season is Here — Up to 30% Off Everything', cta: 'Shop Now', targetUrl: '/collections/holiday', impressions: 24580, clicks: 3421 },
  { id: 'promo-2', name: 'Free Shipping Popup', type: 'popups', status: 'active', startDate: '2024-10-01T00:00:00Z', endDate: '2024-12-31T23:59:59Z', message: 'Free standard shipping on all orders over $50', cta: 'Start Shopping', targetUrl: '/', impressions: 18450, clicks: 2190 },
  { id: 'promo-3', name: 'Featured: Linen Collection', type: 'featured', status: 'active', startDate: '2024-11-01T00:00:00Z', endDate: '2024-12-15T23:59:59Z', message: 'New arrivals: Stone-washed linen essentials for every room', cta: 'Explore Collection', targetUrl: '/collections/linen', impressions: 9820, clicks: 1567 },
];
