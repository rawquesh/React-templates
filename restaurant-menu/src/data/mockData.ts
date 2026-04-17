import { APP_CONFIG } from '../config/appConfig';

// ===== CATEGORIES =====
export const categories = [
  { id: 'c1', name: 'Starters', icon: '🍽️', color: '#f59e0b', description: 'Appetizers & small plates', itemCount: 12, sortOrder: 1, isActive: true },
  { id: 'c2', name: 'Mains', icon: '🍖', color: '#ef4444', description: 'Main course dishes', itemCount: 18, sortOrder: 2, isActive: true },
  { id: 'c3', name: 'Pizza', icon: '🍕', color: '#f97316', description: 'Wood-fired & artisan pizzas', itemCount: 14, sortOrder: 3, isActive: true },
  { id: 'c4', name: 'Burgers', icon: '🍔', color: '#8b5cf6', description: 'Gourmet burgers & wraps', itemCount: 10, sortOrder: 4, isActive: true },
  { id: 'c5', name: 'Beverages', icon: '🥤', color: '#06b6d4', description: 'Drinks & refreshments', itemCount: 22, sortOrder: 5, isActive: true },
  { id: 'c6', name: 'Desserts', icon: '🍰', color: '#ec4899', description: 'Sweet endings', itemCount: 9, sortOrder: 6, isActive: true },
  { id: 'c7', name: 'Chef Specials', icon: '👨‍🍳', color: '#10b981', description: 'Signature chef creations', itemCount: 6, sortOrder: 7, isActive: true },
  { id: 'c8', name: 'Soups & Salads', icon: '🥗', color: '#84cc16', description: 'Light & healthy options', itemCount: 8, sortOrder: 8, isActive: true },
];

// ===== MENU ITEMS =====
export const menuItems = [
  { id: 'm1', name: 'Truffle Mushroom Crostini', description: 'Sautéed wild mushrooms, truffle oil, parmesan, fresh thyme on artisan sourdough', price: 14.5, categoryId: 'c1', tags: ['Vegetarian', 'Bestseller'], isAvailable: true, isBestseller: true, prepTime: 8, calories: 320, image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?w=400&h=300&fit=crop' },
  { id: 'm2', name: 'Crispy Calamari Rings', description: 'Lightly battered squid rings, smoked paprika aioli, fresh lemon', price: 12.0, categoryId: 'c1', tags: ['Spicy'], isAvailable: true, isBestseller: false, prepTime: 10, calories: 410, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop' },
  { id: 'm3', name: 'Burrata Caprese', description: 'Creamy burrata, heirloom tomatoes, aged balsamic, basil pesto, sea salt', price: 16.0, categoryId: 'c1', tags: ['Vegetarian', 'Gluten-Free'], isAvailable: true, isBestseller: true, prepTime: 5, calories: 380, image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=400&h=300&fit=crop' },
  { id: 'm4', name: 'Smoky BBQ Burger', description: 'Angus beef patty, smoked gouda, caramelized onions, BBQ sauce, brioche bun', price: 18.5, categoryId: 'c4', tags: ['Bestseller'], isAvailable: true, isBestseller: true, prepTime: 12, calories: 850, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' },
  { id: 'm5', name: 'Wild Mushroom Risotto', description: 'Arborio rice, porcini, shiitake, parmesan, white wine, fresh herbs', price: 22.0, categoryId: 'c2', tags: ['Vegetarian', 'Gluten-Free'], isAvailable: true, isBestseller: false, prepTime: 20, calories: 620, image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=300&fit=crop' },
  { id: 'm6', name: 'Grilled Herb Chicken', description: 'Free-range chicken breast, rosemary, thyme, garlic butter, seasonal vegetables', price: 24.0, categoryId: 'c2', tags: ['Gluten-Free'], isAvailable: true, isBestseller: true, prepTime: 18, calories: 480, image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=400&h=300&fit=crop' },
  { id: 'm7', name: 'Margherita Pizza', description: 'San Marzano tomatoes, fresh mozzarella, basil, extra virgin olive oil', price: 16.0, categoryId: 'c3', tags: ['Vegetarian', 'Bestseller'], isAvailable: true, isBestseller: true, prepTime: 14, calories: 720, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop' },
  { id: 'm8', name: 'Truffle Pasta', description: 'Hand-rolled pappardelle, black truffle, parmesan cream, aged pecorino', price: 28.0, categoryId: 'c2', tags: ['Vegetarian', 'Chef Special'], isAvailable: true, isBestseller: true, prepTime: 16, calories: 740, image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&h=300&fit=crop' },
  { id: 'm9', name: 'Citrus Cooler', description: 'Fresh orange, lemon, grapefruit, mint, sparkling water, honey', price: 7.5, categoryId: 'c5', tags: ['Vegan', 'Gluten-Free'], isAvailable: true, isBestseller: false, prepTime: 3, calories: 85, image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=400&h=300&fit=crop' },
  { id: 'm10', name: 'Espresso Martini', description: 'Vodka, fresh espresso, coffee liqueur, vanilla, shaken to perfection', price: 14.0, categoryId: 'c5', tags: ['Bestseller'], isAvailable: true, isBestseller: true, prepTime: 4, calories: 195, image: 'https://images.unsplash.com/photo-1545438102-799c3991ffef?w=400&h=300&fit=crop' },
  { id: 'm11', name: 'Tiramisu', description: 'Classic Italian dessert, mascarpone cream, espresso-soaked savoiardi, cocoa', price: 11.0, categoryId: 'c6', tags: ['Bestseller', 'Chef Special'], isAvailable: true, isBestseller: true, prepTime: 5, calories: 420, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop' },
  { id: 'm12', name: 'Paneer Tikka Bowl', description: 'Grilled cottage cheese, saffron rice, tandoori vegetables, mint chutney', price: 19.5, categoryId: 'c2', tags: ['Vegetarian', 'Spicy'], isAvailable: true, isBestseller: false, prepTime: 15, calories: 560, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop' },
  { id: 'm13', name: 'Mediterranean Bowl', description: 'Quinoa, grilled halloumi, hummus, olives, roasted peppers, tahini dressing', price: 17.0, categoryId: 'c2', tags: ['Vegetarian', 'Vegan'], isAvailable: false, isBestseller: false, prepTime: 10, calories: 490, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
  { id: 'm14', name: 'Spicy Tuna Roll', description: 'Fresh bluefin tuna, sriracha mayo, cucumber, avocado, nori, sushi rice', price: 15.5, categoryId: 'c1', tags: ['Spicy'], isAvailable: true, isBestseller: false, prepTime: 8, calories: 340, image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop' },
  { id: 'm15', name: 'Vanilla Bean Crème Brûlée', description: 'Madagascar vanilla, caramelized sugar crust, fresh berries', price: 10.0, categoryId: 'c6', tags: ['Gluten-Free', 'Chef Special'], isAvailable: true, isBestseller: false, prepTime: 6, calories: 380, image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400&h=300&fit=crop' },
  { id: 'm16', name: 'Iced Matcha Latte', description: 'Ceremonial grade matcha, oat milk, vanilla, ice-cold and smooth', price: 6.5, categoryId: 'c5', tags: ['Vegan'], isAvailable: true, isBestseller: false, prepTime: 3, calories: 120, image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400&h=300&fit=crop' },
  { id: 'm17', name: 'Grilled Salmon Fillet', description: 'Atlantic salmon, lemon butter, asparagus, roasted potatoes, dill sauce', price: 26.0, categoryId: 'c2', tags: ['Gluten-Free', 'Bestseller'], isAvailable: true, isBestseller: true, prepTime: 18, calories: 520, image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop' },
  { id: 'm18', name: 'BBQ Pulled Pork Pizza', description: 'Smoked pulled pork, BBQ sauce, red onion, jalapeños, mozzarella', price: 19.0, categoryId: 'c3', tags: ['Spicy'], isAvailable: true, isBestseller: false, prepTime: 14, calories: 810, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop' },
  { id: 'm19', name: 'Caesar Salad', description: 'Romaine hearts, house-made Caesar dressing, parmesan crisps, croutons', price: 13.0, categoryId: 'c8', tags: [], isAvailable: true, isBestseller: false, prepTime: 6, calories: 290, image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400&h=300&fit=crop' },
  { id: 'm20', name: 'Dark Chocolate Lava Cake', description: 'Molten Valrhona chocolate, vanilla bean ice cream, berry compote', price: 12.0, categoryId: 'c6', tags: ['Chef Special'], isAvailable: true, isBestseller: true, prepTime: 12, calories: 510, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop' },
];

// ===== TABLES =====
export const tables = [
  { id: 't1', number: 'A1', capacity: 2, status: 'occupied', branchId: 'b1', currentOrder: 'ORD-4521', server: 'Maria Chen', startTime: new Date(Date.now() - 45 * 60000).toISOString(), bill: 87.5 },
  { id: 't2', number: 'A2', capacity: 2, status: 'available', branchId: 'b1', currentOrder: null, server: null, startTime: null, bill: 0 },
  { id: 't3', number: 'A3', capacity: 4, status: 'reserved', branchId: 'b1', currentOrder: 'ORD-4522', server: 'James Park', startTime: null, bill: 0 },
  { id: 't4', number: 'B1', capacity: 4, status: 'occupied', branchId: 'b1', currentOrder: 'ORD-4518', server: 'Sofia Rodriguez', startTime: new Date(Date.now() - 72 * 60000).toISOString(), bill: 156.0 },
  { id: 't5', number: 'B2', capacity: 6, status: 'cleaning', branchId: 'b1', currentOrder: 'ORD-4515', server: 'Maria Chen', startTime: null, bill: 0 },
  { id: 't6', number: 'B3', capacity: 4, status: 'occupied', branchId: 'b1', currentOrder: 'ORD-4523', server: 'James Park', startTime: new Date(Date.now() - 20 * 60000).toISOString(), bill: 42.0 },
  { id: 't7', number: 'C1', capacity: 8, status: 'occupied', branchId: 'b1', currentOrder: 'ORD-4520', server: 'Alex Thompson', startTime: new Date(Date.now() - 95 * 60000).toISOString(), bill: 324.0 },
  { id: 't8', number: 'C2', capacity: 8, status: 'available', branchId: 'b1', currentOrder: null, server: null, startTime: null, bill: 0 },
  { id: 't9', number: 'P1', capacity: 2, status: 'occupied', branchId: 'b1', currentOrder: 'ORD-4524', server: 'Sofia Rodriguez', startTime: new Date(Date.now() - 10 * 60000).toISOString(), bill: 28.5 },
  { id: 't10', number: 'P2', capacity: 2, status: 'reserved', branchId: 'b1', currentOrder: null, server: null, startTime: null, bill: 0 },
];

// ===== STAFF =====
export const staff = [
  { id: 's1', name: 'Maria Chen', role: 'Manager', avatar: 'MC', email: 'maria.chen@servatable.com', phone: '+1 (555) 234-5678', status: 'active', branchId: 'b1', shift: 'Day', tables: ['A1', 'B5'], joinedDate: '2022-03-15', ordersToday: 18, performance: 94 },
  { id: 's2', name: 'James Park', role: 'Waiter', avatar: 'JP', email: 'james.park@servatable.com', phone: '+1 (555) 345-6789', status: 'active', branchId: 'b1', shift: 'Day', tables: ['A3', 'B3', 'B4'], joinedDate: '2023-06-01', ordersToday: 24, performance: 88 },
  { id: 's3', name: 'Sofia Rodriguez', role: 'Waiter', avatar: 'SR', email: 'sofia.r@servatable.com', phone: '+1 (555) 456-7890', status: 'active', branchId: 'b1', shift: 'Day', tables: ['B1', 'P1', 'P2'], joinedDate: '2023-09-12', ordersToday: 21, performance: 91 },
  { id: 's4', name: 'Alex Thompson', role: 'Waiter', avatar: 'AT', email: 'alex.t@servatable.com', phone: '+1 (555) 567-8901', status: 'active', branchId: 'b1', shift: 'Evening', tables: ['C1', 'C2'], joinedDate: '2024-01-20', ordersToday: 15, performance: 86 },
  { id: 's5', name: 'Ravi Patel', role: 'Kitchen Staff', avatar: 'RP', email: 'ravi.p@servatable.com', phone: '+1 (555) 678-9012', status: 'active', branchId: 'b1', shift: 'Day', tables: [], joinedDate: '2022-11-05', ordersToday: 67, performance: 96 },
  { id: 's6', name: 'Emma Wilson', role: 'Cashier', avatar: 'EW', email: 'emma.w@servatable.com', phone: '+1 (555) 789-0123', status: 'active', branchId: 'b1', shift: 'Day', tables: [], joinedDate: '2023-02-28', ordersToday: 45, performance: 92 },
  { id: 's7', name: 'David Kim', role: 'Kitchen Staff', avatar: 'DK', email: 'david.k@servatable.com', phone: '+1 (555) 890-1234', status: 'on-break', branchId: 'b1', shift: 'Day', tables: [], joinedDate: '2024-03-10', ordersToday: 43, performance: 89 },
  { id: 's8', name: 'Nina Gupta', role: 'Host', avatar: 'NG', email: 'nina.g@servatable.com', phone: '+1 (555) 901-2345', status: 'active', branchId: 'b1', shift: 'Day', tables: [], joinedDate: '2023-08-15', ordersToday: 0, performance: 95 },
];

// ===== ORDERS =====
function hoursAgo(h: number) {
  return new Date(Date.now() - h * 3600000).toISOString();
}

export const orders = [
  { id: 'ORD-4524', table: 'P1', branchId: 'b1', status: 'new', source: 'QR Scan', items: [{ name: 'Margherita Pizza', qty: 1, price: 16.0 }, { name: 'Citrus Cooler', qty: 2, price: 7.5 }], subtotal: 31.0, tax: 2.79, total: 33.79, paymentStatus: 'pending', paymentMethod: null, waiter: 'Sofia Rodriguez', createdAt: hoursAgo(0.17), updatedAt: hoursAgo(0.17) },
  { id: 'ORD-4523', table: 'B3', branchId: 'b1', status: 'preparing', source: 'Waiter', items: [{ name: 'Smoky BBQ Burger', qty: 2, price: 18.5 }, { name: 'Truffle Mushroom Crostini', qty: 1, price: 14.5 }], subtotal: 51.5, tax: 4.64, total: 56.14, paymentStatus: 'pending', paymentMethod: null, waiter: 'James Park', createdAt: hoursAgo(0.33), updatedAt: hoursAgo(0.15) },
  { id: 'ORD-4522', table: 'A3', branchId: 'b1', status: 'confirmed', source: 'Counter', items: [{ name: 'Wild Mushroom Risotto', qty: 2, price: 22.0 }], subtotal: 44.0, tax: 3.96, total: 47.96, paymentStatus: 'pending', paymentMethod: null, waiter: 'James Park', createdAt: hoursAgo(0.5), updatedAt: hoursAgo(0.4) },
  { id: 'ORD-4521', table: 'A1', branchId: 'b1', status: 'preparing', source: 'QR Scan', items: [{ name: 'Truffle Pasta', qty: 1, price: 28.0 }, { name: 'Caesar Salad', qty: 1, price: 13.0 }, { name: 'Espresso Martini', qty: 2, price: 14.0 }], subtotal: 69.0, tax: 6.21, total: 75.21, paymentStatus: 'pending', paymentMethod: null, waiter: 'Maria Chen', createdAt: hoursAgo(0.75), updatedAt: hoursAgo(0.2) },
  { id: 'ORD-4520', table: 'C1', branchId: 'b1', status: 'served', source: 'Waiter', items: [{ name: 'Grilled Salmon Fillet', qty: 3, price: 26.0 }, { name: 'Tiramisu', qty: 3, price: 11.0 }, { name: 'Espresso Martini', qty: 2, price: 14.0 }], subtotal: 133.0, tax: 11.97, total: 144.97, paymentStatus: 'pending', paymentMethod: null, waiter: 'Alex Thompson', createdAt: hoursAgo(1.58), updatedAt: hoursAgo(0.08) },
  { id: 'ORD-4519', branchId: 'b1', status: 'ready', source: 'QR Scan', items: [{ name: 'Margherita Pizza', qty: 1, price: 16.0 }, { name: 'Iced Matcha Latte', qty: 1, price: 6.5 }], subtotal: 22.5, tax: 2.03, total: 24.53, paymentStatus: 'pending', paymentMethod: null, waiter: 'Maria Chen', createdAt: hoursAgo(1.2), updatedAt: hoursAgo(0.05) },
  { id: 'ORD-4518', table: 'B1', branchId: 'b1', status: 'served', source: 'Waiter', items: [{ name: 'Dark Chocolate Lava Cake', qty: 2, price: 12.0 }, { name: 'Grilled Herb Chicken', qty: 2, price: 24.0 }, { name: 'Vanilla Bean Crème Brûlée', qty: 1, price: 10.0 }], subtotal: 82.0, tax: 7.38, total: 89.38, paymentStatus: 'paid', paymentMethod: 'Card', waiter: 'Sofia Rodriguez', createdAt: hoursAgo(1.2), updatedAt: hoursAgo(0.5) },
  { id: 'ORD-4517', branchId: 'b1', status: 'completed', source: 'Counter', items: [{ name: 'Burrata Caprese', qty: 1, price: 16.0 }, { name: 'Espresso Martini', qty: 1, price: 14.0 }], subtotal: 30.0, tax: 2.7, total: 32.7, paymentStatus: 'paid', paymentMethod: 'UPI', waiter: 'Emma Wilson', createdAt: hoursAgo(2.0), updatedAt: hoursAgo(1.0) },
  { id: 'ORD-4516', branchId: 'b2', status: 'completed', source: 'QR Scan', items: [{ name: 'Spicy Tuna Roll', qty: 2, price: 15.5 }, { name: 'Miso Soup', qty: 2, price: 5.0 }], subtotal: 41.0, tax: 3.69, total: 44.69, paymentStatus: 'paid', paymentMethod: 'Wallet', waiter: 'Staff', createdAt: hoursAgo(2.5), updatedAt: hoursAgo(1.5) },
  { id: 'ORD-4515', table: 'B2', branchId: 'b1', status: 'completed', source: 'Waiter', items: [{ name: 'BBQ Pulled Pork Pizza', qty: 2, price: 19.0 }, { name: 'Crispy Calamari Rings', qty: 1, price: 12.0 }], subtotal: 50.0, tax: 4.5, total: 54.5, paymentStatus: 'paid', paymentMethod: 'Cash', waiter: 'James Park', createdAt: hoursAgo(2.8), updatedAt: hoursAgo(1.8) },
  { id: 'ORD-4514', branchId: 'b1', status: 'cancelled', source: 'Counter', items: [{ name: 'Paneer Tikka Bowl', qty: 1, price: 19.5 }], subtotal: 19.5, tax: 1.76, total: 21.26, paymentStatus: 'refunded', paymentMethod: 'Card', waiter: 'Emma Wilson', createdAt: hoursAgo(3.0), updatedAt: hoursAgo(2.5) },
];

// ===== KITCHEN TICKETS =====
export const kitchenTickets = [
  { id: 'KT-1201', orderId: 'ORD-4524', items: [{ name: 'Margherita Pizza', qty: 1, status: 'new' }], status: 'new', priority: 'normal', station: 'Pizza', createdAt: hoursAgo(0.17), elapsed: 2 },
  { id: 'KT-1200', orderId: 'ORD-4523', items: [{ name: 'Smoky BBQ Burger', qty: 2, status: 'preparing' }, { name: 'Truffle Mushroom Crostini', qty: 1, status: 'ready' }], status: 'preparing', priority: 'normal', station: 'Grill', createdAt: hoursAgo(0.33), elapsed: 8 },
  { id: 'KT-1199', orderId: 'ORD-4521', items: [{ name: 'Truffle Pasta', qty: 1, status: 'preparing' }, { name: 'Caesar Salad', qty: 1, status: 'ready' }], status: 'preparing', priority: 'high', station: 'Pasta', createdAt: hoursAgo(0.75), elapsed: 12 },
  { id: 'KT-1198', orderId: 'ORD-4519', items: [{ name: 'Margherita Pizza', qty: 1, status: 'ready' }, { name: 'Iced Matcha Latte', qty: 1, status: 'ready' }], status: 'ready', priority: 'normal', station: 'Pizza', createdAt: hoursAgo(1.2), elapsed: 15 },
  { id: 'KT-1197', orderId: 'ORD-4520', items: [{ name: 'Grilled Salmon Fillet', qty: 3, status: 'ready' }, { name: 'Tiramisu', qty: 3, status: 'ready' }], status: 'ready', priority: 'urgent', station: 'Hot', createdAt: hoursAgo(1.58), elapsed: 18 },
];

// ===== PAYMENTS =====
export const payments = [
  { id: 'PAY-001', orderId: 'ORD-4518', amount: 89.38, method: 'Card', status: 'paid', branchId: 'b1', customer: 'Walk-in', cardLast4: '4582', processedAt: hoursAgo(0.5) },
  { id: 'PAY-002', orderId: 'ORD-4517', amount: 32.7, method: 'UPI', status: 'paid', branchId: 'b1', customer: 'Walk-in', cardLast4: null, processedAt: hoursAgo(1.0) },
  { id: 'PAY-003', orderId: 'ORD-4516', amount: 44.69, method: 'Wallet', status: 'paid', branchId: 'b2', customer: 'Online', cardLast4: null, processedAt: hoursAgo(1.5) },
  { id: 'PAY-004', orderId: 'ORD-4515', amount: 54.5, method: 'Cash', status: 'paid', branchId: 'b1', customer: 'Walk-in', cardLast4: null, processedAt: hoursAgo(1.8) },
  { id: 'PAY-005', orderId: 'ORD-4514', amount: 21.26, method: 'Card', status: 'refunded', branchId: 'b1', customer: 'Walk-in', cardLast4: '7891', processedAt: hoursAgo(2.5) },
  { id: 'PAY-006', orderId: 'ORD-4510', amount: 156.0, method: 'Card', status: 'paid', branchId: 'b1', customer: 'Member #4521', cardLast4: '1234', processedAt: hoursAgo(2.2) },
  { id: 'PAY-007', orderId: 'ORD-4508', amount: 48.0, method: 'UPI', status: 'paid', branchId: 'b3', customer: 'Walk-in', cardLast4: null, processedAt: hoursAgo(2.8) },
  { id: 'PAY-008', orderId: 'ORD-4505', amount: 75.0, method: 'Card', status: 'paid', branchId: 'b2', customer: 'Member #3891', cardLast4: '6543', processedAt: hoursAgo(3.0) },
];

// ===== PROMOTIONS =====
export const promotions = [
  { id: 'p1', name: 'Happy Hour', description: '20% off on all beverages between 3-6 PM', code: 'HAPPY20', type: 'percentage', value: 20, minOrder: 15, maxDiscount: 10, startDate: '2026-01-01', endDate: '2026-12-31', status: 'active', usageCount: 234, totalDiscount: 892.5, targetAudience: 'All Customers', branchIds: ['b1', 'b2', 'b3', 'b4'] },
  { id: 'p2', name: 'First Order Welcome', description: '15% off on your first QR menu order', code: 'WELCOME15', type: 'percentage', value: 15, minOrder: 25, maxDiscount: 20, startDate: '2026-01-01', endDate: '2026-06-30', status: 'active', usageCount: 567, totalDiscount: 2340.0, targetAudience: 'New Customers', branchIds: ['b1', 'b2', 'b3', 'b4'] },
  { id: 'p3', name: 'Weekend Brunch Deal', description: 'Free mocktail with any main course on weekends', code: 'BRUNCHFREE', type: 'free_item', value: 0, minOrder: 30, maxDiscount: 0, startDate: '2026-03-01', endDate: '2026-05-31', status: 'active', usageCount: 89, totalDiscount: 445.0, targetAudience: 'Weekend Diners', branchIds: ['b1', 'b3'] },
  { id: 'p4', name: 'Corporate Lunch', description: '10% off on bulk orders above $100 for corporate events', code: 'CORP10', type: 'percentage', value: 10, minOrder: 100, maxDiscount: 50, startDate: '2026-01-01', endDate: '2026-12-31', status: 'active', usageCount: 45, totalDiscount: 1890.0, targetAudience: 'Corporate', branchIds: ['b1', 'b4'] },
  { id: 'p5', name: 'Summer Special', description: 'Buy 2 pizzas, get 1 free on all large pizzas', code: 'SUMMER3', type: 'bogo', value: 0, minOrder: 0, maxDiscount: 0, startDate: '2026-06-01', endDate: '2026-08-31', status: 'scheduled', usageCount: 0, totalDiscount: 0, targetAudience: 'All Customers', branchIds: ['b1', 'b2', 'b3'] },
  { id: 'p6', name: 'Loyalty Reward', description: '$5 off for returning customers (3+ visits)', code: 'LOYAL5', type: 'fixed', value: 5, minOrder: 20, maxDiscount: 5, startDate: '2025-10-01', endDate: '2026-03-31', status: 'expired', usageCount: 412, totalDiscount: 2060.0, targetAudience: 'Loyal Customers', branchIds: ['b1', 'b2'] },
];

// ===== BRANCHES =====
export const branches = [
  { id: 'b1', name: 'City Center', address: '42 Market Street, Downtown', phone: '+1 (555) 100-0001', manager: 'Maria Chen', tables: 24, staff: 12, status: 'active', todayRevenue: 4872.5, todayOrders: 58, rating: 4.8, image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop', coords: { lat: 40.7128, lng: -74.0060 } },
  { id: 'b2', name: 'Riverside Bistro', address: '8 Harbor View Lane', phone: '+1 (555) 100-0002', manager: 'Chris Lee', tables: 18, staff: 8, status: 'active', todayRevenue: 3240.0, todayOrders: 41, rating: 4.6, image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600&h=400&fit=crop', coords: { lat: 40.7282, lng: -73.9942 } },
  { id: 'b3', name: 'Urban Table House', address: '15 High Street, West Wing', phone: '+1 (555) 100-0003', manager: 'Rachel Green', tables: 32, staff: 16, status: 'active', todayRevenue: 6150.0, todayOrders: 72, rating: 4.9, image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&h=400&fit=crop', coords: { lat: 40.7484, lng: -73.9857 } },
  { id: 'b4', name: 'Midtown Kitchen', address: '200 Midtown Plaza', phone: '+1 (555) 100-0004', manager: 'Tom Baker', tables: 16, staff: 7, status: 'active', todayRevenue: 2180.0, todayOrders: 29, rating: 4.5, image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&h=400&fit=crop', coords: { lat: 40.7549, lng: -73.9840 } },
];

// ===== ANNOUNCEMENTS =====
export const announcements = [
  { id: 'a1', title: 'New Summer Menu Launching June 1st', content: 'We are thrilled to introduce our refreshed summer menu featuring seasonal ingredients, new cold-pressed beverages, and exclusive grilled specials. All staff must review the new items before the launch date.', category: 'Menu Update', status: 'published', audience: 'All Staff', branchIds: ['b1', 'b2', 'b3', 'b4'], isPinned: true, createdAt: hoursAgo(24), publishedAt: hoursAgo(20) },
  { id: 'a2', title: 'Kitchen Equipment Maintenance — Sunday 6AM', content: 'Scheduled maintenance for the main grill station and oven. Kitchen team should coordinate prep schedule accordingly.预计 downtime: 2 hours.', category: 'Operations', status: 'published', audience: 'Kitchen Team', branchIds: ['b1'], isPinned: false, createdAt: hoursAgo(48), publishedAt: hoursAgo(46) },
  { id: 'a3', title: 'Staff Training: Allergy Awareness Module', content: 'All front-of-house staff must complete the online allergy awareness training module by end of this month. Certificate must be submitted to management.', category: 'Training', status: 'published', audience: 'Front of House', branchIds: ['b1', 'b2', 'b3', 'b4'], isPinned: false, createdAt: hoursAgo(72), publishedAt: hoursAgo(70) },
  { id: 'a4', title: 'Customer Feedback: March Highlights', content: 'Thank you to everyone who contributed to our March customer satisfaction survey. We received 847 responses with a 4.7/5 average rating. Top praised: staff friendliness, food quality, and ambiance.', category: 'General', status: 'published', audience: 'All Staff', branchIds: ['b1', 'b2', 'b3', 'b4'], isPinned: false, createdAt: hoursAgo(120), publishedAt: hoursAgo(118) },
  { id: 'a5', title: 'Upcoming: Easter Weekend Specials', content: 'Draft announcement for Easter weekend special menu and extended hours. To be published next week after finalizing the menu with the chef.', category: 'Events', status: 'draft', audience: 'All Staff', branchIds: ['b1', 'b2', 'b3'], isPinned: false, createdAt: hoursAgo(5), publishedAt: null },
];

// ===== ACTIVITY FEED =====
export const activityFeed = [
  { id: 'act1', type: 'order', message: 'New order #ORD-4524 received from Table P1 via QR Scan', time: hoursAgo(0.17), icon: 'ShoppingBag' },
  { id: 'act2', type: 'payment', message: 'Payment of $89.38 received for Order #ORD-4518 (Card ****4582)', time: hoursAgo(0.5), icon: 'CreditCard' },
  { id: 'act3', type: 'kitchen', message: 'Kitchen ticket KT-1199 marked as Preparing — Truffle Pasta', time: hoursAgo(0.2), icon: 'ChefHat' },
  { id: 'act4', type: 'order', message: 'Order #ORD-4523 confirmed by James Park', time: hoursAgo(0.4), icon: 'Check' },
  { id: 'act5', type: 'table', message: 'Table B2 marked as Cleaning after checkout', time: hoursAgo(1.8), icon: 'LayoutGrid' },
  { id: 'act6', type: 'kitchen', message: 'Kitchen ticket KT-1197 marked Ready — Grilled Salmon Fillet', time: hoursAgo(0.08), icon: 'ChefHat' },
  { id: 'act7', type: 'promo', message: 'Promo code HAPPY20 applied — 20% off beverage order', time: hoursAgo(0.8), icon: 'Tag' },
  { id: 'act8', type: 'staff', message: 'David Kim marked On Break (Kitchen Staff)', time: hoursAgo(1.5), icon: 'Users' },
  { id: 'act9', type: 'order', message: 'Order #ORD-4517 completed — UPI payment of $32.70 confirmed', time: hoursAgo(1.0), icon: 'Check' },
  { id: 'act10', type: 'announcement', message: 'New announcement: "New Summer Menu Launching June 1st" published', time: hoursAgo(20), icon: 'Bell' },
];

// ===== CHART DATA =====
export const salesTrendData = [
  { day: 'Mon', sales: 3200, orders: 42 },
  { day: 'Tue', sales: 2850, orders: 38 },
  { day: 'Wed', sales: 4100, orders: 55 },
  { day: 'Thu', sales: 3650, orders: 48 },
  { day: 'Fri', sales: 5200, orders: 68 },
  { day: 'Sat', sales: 6100, orders: 82 },
  { day: 'Sun', sales: 4872, orders: 58 },
];

export const hourlyData = [
  { hour: '10AM', orders: 8 }, { hour: '11AM', orders: 15 },
  { hour: '12PM', orders: 32 }, { hour: '1PM', orders: 38 },
  { hour: '2PM', orders: 22 }, { hour: '3PM', orders: 18 },
  { hour: '4PM', orders: 12 }, { hour: '5PM', orders: 20 },
  { hour: '6PM', orders: 45 }, { hour: '7PM', orders: 62 },
  { hour: '8PM', orders: 58 }, { hour: '9PM', orders: 35 },
  { hour: '10PM', orders: 20 },
];

export const categorySalesData = [
  { name: 'Mains', value: 35, color: '#ef4444' },
  { name: 'Pizza', value: 22, color: '#f97316' },
  { name: 'Burgers', value: 15, color: '#8b5cf6' },
  { name: 'Beverages', value: 18, color: '#06b6d4' },
  { name: 'Desserts', value: 6, color: '#ec4899' },
  { name: 'Starters', value: 4, color: '#f59e0b' },
];

export const paymentMethodData = [
  { method: 'Card', count: 156, amount: 8920, color: '#3b82f6' },
  { method: 'UPI', count: 98, amount: 4210, color: '#10b981' },
  { method: 'Cash', count: 67, amount: 2340, color: '#f59e0b' },
  { method: 'Wallet', count: 42, amount: 1560, color: '#8b5cf6' },
];

export const weeklyRevenueData = [
  { week: 'Week 1', revenue: 28400, orders: 380 },
  { week: 'Week 2', revenue: 31200, orders: 415 },
  { week: 'Week 3', revenue: 29800, orders: 392 },
  { week: 'Week 4', revenue: 34500, orders: 458 },
];

// ===== DASHBOARD STATS =====
export const dashboardStats = {
  todayRevenue: 4872.5,
  todayOrders: 58,
  activeTables: 5,
  pendingOrders: 3,
  avgOrderValue: 84.01,
  completionRate: 94,
  avgPrepTime: 14,
  totalStaff: 12,
  busyHour: '7:00 PM',
  customerRating: 4.8,
  newOrdersToday: 12,
};

// ===== QR MENU PREVIEW DATA =====
export const qrMenuPreview = {
  restaurantName: 'ServaTable',
  tagline: 'Fresh. Flavorful. Forever.',
  theme: 'modern',
  accentColor: '#3b82f6',
  items: menuItems.slice(0, 6).map(m => ({ name: m.name, price: m.price, tags: m.tags })),
};
