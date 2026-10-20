export interface AnalyticsData {
  revenue: { date: string; amount: number }[];
  ordersByDay: { date: string; orders: number }[];
  salesByCategory: { category: string; amount: number; orders: number }[];
  topProducts: { id: string; name: string; sku: string; sales: number; revenue: number; image: string }[];
  ordersByChannel: { channel: string; orders: number; revenue: number }[];
  customerMetrics: { newCustomers: number; returningCustomers: number; retentionRate: number; churnRate: number };
  inventoryTurnover: { category: string; turnoverRate: number; daysToSell: number }[];
  refundRate: { period: string; rate: number; amount: number };
  kpis: {
    totalRevenue: number;
    revenueChange: number;
    totalOrders: number;
    ordersChange: number;
    averageOrderValue: number;
    aovChange: number;
    conversionRate: number;
    conversionChange: number;
  };
}

function generateDateRange(days: number) {
  const dates: string[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
    dates.push(d.toISOString().split('T')[0] ?? '');
  }
  return dates;
}

const dates30 = generateDateRange(30);

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = seededRandom(42);

export const analyticsData: AnalyticsData = {
  revenue: dates30.map((date, i) => {
    const base = 2800 + Math.sin(i / 3) * 800;
    const noise = rand() * 1200;
    const weekend = new Date(date).getDay() === 0 || new Date(date).getDay() === 6 ? 0.7 : 1;
    return { date, amount: Math.round((base + noise) * weekend) };
  }),
  ordersByDay: dates30.map((date, i) => {
    const base = 22 + Math.sin(i / 4) * 8;
    const noise = rand() * 10;
    const weekend = new Date(date).getDay() === 0 || new Date(date).getDay() === 6 ? 0.6 : 1;
    return { date, orders: Math.max(1, Math.round((base + noise) * weekend)) };
  }),
  salesByCategory: [
    { category: 'Home Goods', amount: 12450.00, orders: 87 },
    { category: 'Accessories', amount: 8920.00, orders: 124 },
    { category: 'Apparel', amount: 6340.00, orders: 52 },
    { category: 'Kitchen & Dining', amount: 4560.00, orders: 71 },
    { category: 'Beauty & Care', amount: 2180.00, orders: 23 },
  ],
  topProducts: [
    { id: 'p9', name: 'Organic Cotton Tote', sku: 'TX-TOT-ORG-LGE', sales: 142, revenue: 4544.00, image: 'https://picsum.photos/seed/tote/40/40' },
    { id: 'p4', name: 'Leather Card Holder', sku: 'LT-CH-RFL-BRN', sales: 98, revenue: 3430.00, image: 'https://picsum.photos/seed/wallet/40/40' },
    { id: 'p14', name: 'Slim Bifold Leather Wallet', sku: 'LT-WL-BF-COG', sales: 87, revenue: 4176.00, image: 'https://picsum.photos/seed/wallet3/40/40' },
    { id: 'p3', name: 'Ceramic Pour-Over Set', sku: 'CR-PO-SET-BLK', sales: 65, revenue: 4420.00, image: 'https://picsum.photos/seed/coffee/40/40' },
    { id: 'p8', name: 'Minimalist Desk Clock', sku: 'HM-CLK-DSK-BRS', sales: 54, revenue: 4050.00, image: 'https://picsum.photos/seed/clock/40/40' },
  ],
  ordersByChannel: [
    { channel: 'Direct', orders: 189, revenue: 24150.00 },
    { channel: 'Organic Search', orders: 142, revenue: 17890.00 },
    { channel: 'Social Media', orders: 67, revenue: 8540.00 },
    { channel: 'Email', orders: 58, revenue: 7420.00 },
    { channel: 'Paid Ads', orders: 31, revenue: 3950.00 },
  ],
  customerMetrics: {
    newCustomers: 87,
    returningCustomers: 156,
    retentionRate: 64.2,
    churnRate: 8.5,
  },
  inventoryTurnover: [
    { category: 'Accessories', turnoverRate: 8.4, daysToSell: 43 },
    { category: 'Home Goods', turnoverRate: 5.2, daysToSell: 70 },
    { category: 'Apparel', turnoverRate: 4.8, daysToSell: 76 },
    { category: 'Kitchen & Dining', turnoverRate: 6.1, daysToSell: 60 },
    { category: 'Beauty & Care', turnoverRate: 3.9, daysToSell: 94 },
  ],
  refundRate: { period: 'Last 30 days', rate: 2.4, amount: 1340.00 },
  kpis: {
    totalRevenue: 61950.00,
    revenueChange: 12.4,
    totalOrders: 487,
    ordersChange: 8.7,
    averageOrderValue: 127.21,
    aovChange: 3.4,
    conversionRate: 3.8,
    conversionChange: 0.6,
  },
};

export const recentActivity = [
  { id: 'a1', type: 'order', message: 'New order #10048 from Marcus Holloway', time: '2 minutes ago', icon: 'ShoppingCart', color: 'primary' },
  { id: 'a2', type: 'stock', message: 'Low stock alert: Japanese Cedar Candle (3 units)', time: '15 minutes ago', icon: 'AlertTriangle', color: 'warning' },
  { id: 'a3', type: 'order', message: 'Order #10047 shipped via UPS Ground', time: '32 minutes ago', icon: 'Truck', color: 'info' },
  { id: 'a4', type: 'payment', message: 'Payment of $145.00 received for order #10046', time: '1 hour ago', icon: 'CreditCard', color: 'success' },
  { id: 'a5', type: 'restock', message: 'Restock: 50 units of Canvas Weekender Bag received', time: '2 hours ago', icon: 'PackagePlus', color: 'success' },
  { id: 'a6', type: 'coupon', message: 'HOLIDAY30 coupon used by Lucas Fernandez', time: '2 hours ago', icon: 'Tag', color: 'primary' },
  { id: 'a7', type: 'stock', message: 'Out of stock: Stainless Steel Water Bottle', time: '3 hours ago', icon: 'AlertCircle', color: 'danger' },
  { id: 'a8', type: 'order', message: 'New order #10045 from Elena Vasquez', time: '4 hours ago', icon: 'ShoppingCart', color: 'primary' },
  { id: 'a9', type: 'customer', message: 'New customer registration: Wei Zhang', time: '5 hours ago', icon: 'UserPlus', color: 'info' },
  { id: 'a10', type: 'return', message: 'Return request for order #10038 — approved', time: '6 hours ago', icon: 'RotateCcw', color: 'warning' },
];
