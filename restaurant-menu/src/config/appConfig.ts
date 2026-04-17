import { LayoutDashboard, UtensilsCrossed, Layers, ShoppingBag, LayoutGrid, ChefHat, Users, Tag, CreditCard, BarChart3, Building2, Bell, Settings, QrCode } from 'lucide-react';

export const APP_CONFIG = {
  name: 'ServaTable',
  tagline: 'Restaurant Operations, Simplified.',
  description: 'The complete QR menu & table order management platform for modern restaurants and hospitality businesses.',
  version: '2.4.1',

  logo: {
    text: 'ServaTable',
    initials: 'ST',
  },

  sidebar: {
    width: 260,
    collapsedWidth: 72,
    label: 'Navigation',
  },

  pages: {
    dashboard: { label: 'Dashboard', path: '/dashboard' },
    menu: { label: 'Menu', path: '/menu' },
    categories: { label: 'Categories', path: '/categories' },
    orders: { label: 'Orders', path: '/orders' },
    tables: { label: 'Tables', path: '/tables' },
    kitchen: { label: 'Kitchen', path: '/kitchen' },
    staff: { label: 'Staff', path: '/staff' },
    promotions: { label: 'Promotions', path: '/promotions' },
    payments: { label: 'Payments', path: '/payments' },
    reports: { label: 'Reports', path: '/reports' },
    branches: { label: 'Branches', path: '/branches' },
    announcements: { label: 'Announcements', path: '/announcements' },
    settings: { label: 'Settings', path: '/settings' },
  },

  navGroups: [
    {
      label: 'Operations',
      items: [
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { label: 'Orders', path: '/orders', icon: ShoppingBag },
        { label: 'Tables', path: '/tables', icon: LayoutGrid },
        { label: 'Kitchen', path: '/kitchen', icon: ChefHat },
      ],
    },
    {
      label: 'Catalog',
      items: [
        { label: 'Menu', path: '/menu', icon: UtensilsCrossed },
        { label: 'Categories', path: '/categories', icon: Layers },
      ],
    },
    {
      label: 'Management',
      items: [
        { label: 'Staff', path: '/staff', icon: Users },
        { label: 'Branches', path: '/branches', icon: Building2 },
        { label: 'Promotions', path: '/promotions', icon: Tag },
        { label: 'Payments', path: '/payments', icon: CreditCard },
      ],
    },
    {
      label: 'Insights',
      items: [
        { label: 'Reports', path: '/reports', icon: BarChart3 },
        { label: 'Announcements', path: '/announcements', icon: Bell },
      ],
    },
    {
      label: 'System',
      items: [
        { label: 'Settings', path: '/settings', icon: Settings },
      ],
    },
  ],

  orderStatuses: [
    { value: 'new', label: 'New', color: 'info' },
    { value: 'confirmed', label: 'Confirmed', color: 'primary' },
    { value: 'preparing', label: 'Preparing', color: 'warning' },
    { value: 'ready', label: 'Ready', color: 'success' },
    { value: 'served', label: 'Served', color: 'primary' },
    { value: 'completed', label: 'Completed', color: 'success' },
    { value: 'cancelled', label: 'Cancelled', color: 'danger' },
  ],

  paymentStatuses: [
    { value: 'pending', label: 'Pending', color: 'warning' },
    { value: 'paid', label: 'Paid', color: 'success' },
    { value: 'refunded', label: 'Refunded', color: 'danger' },
    { value: 'failed', label: 'Failed', color: 'danger' },
  ],

  tableStatuses: [
    { value: 'available', label: 'Available', color: 'success' },
    { value: 'occupied', label: 'Occupied', color: 'warning' },
    { value: 'reserved', label: 'Reserved', color: 'info' },
    { value: 'cleaning', label: 'Cleaning', color: 'muted' },
  ],

  orderSources: ['QR Scan', 'Waiter', 'Counter', 'Online'],
  paymentMethods: ['Cash', 'Card', 'UPI', 'Wallet'],
  staffRoles: ['Manager', 'Waiter', 'Cashier', 'Kitchen Staff', 'Host'],
  dietaryTags: ['Vegetarian', 'Vegan', 'Gluten-Free', 'Halal', 'Kosher', 'Spicy', 'New', 'Bestseller'],
};

export const DEFAULT_BRANCH = 'City Center';
export const DEFAULT_BRANCHES = [
  { id: 'b1', name: 'City Center', address: '42 Market Street, Downtown' },
  { id: 'b2', name: 'Riverside Bistro', address: '8 Harbor View Lane' },
  { id: 'b3', name: 'Urban Table House', address: '15 High Street, West Wing' },
  { id: 'b4', name: 'Midtown Kitchen', address: '200 Midtown Plaza' },
];
