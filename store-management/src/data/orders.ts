export interface Order {
  id: string;
  orderNumber: string;
  customer: {
    id: string;
    name: string;
    email: string;
    avatar?: string;
  };
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'paid' | 'pending' | 'refunded' | 'failed';
  paymentMethod: 'card' | 'paypal' | 'bank' | 'cod';
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  shippingAddress: Address;
  billingAddress: Address;
  trackingNumber?: string;
  notes?: string;
  timeline: TimelineEvent[];
}

export interface OrderItem {
  id: string;
  productId: string;
  name: string;
  sku: string;
  quantity: number;
  price: number;
  total: number;
  image?: string;
}

export interface Address {
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone?: string;
}

export interface TimelineEvent {
  id: string;
  type: 'created' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'note' | 'cancelled' | 'refunded';
  label: string;
  description?: string;
  timestamp: string;
  user?: string;
}

const customers = [
  { id: 'c1', name: 'Marcus Holloway', email: 'marcus.holloway@proton.me', avatar: 'https://i.pravatar.cc/40?img=12' },
  { id: 'c2', name: 'Elena Vasquez', email: 'elena.v@outlook.com', avatar: 'https://i.pravatar.cc/40?img=5' },
  { id: 'c3', name: 'James Okonkwo', email: 'james.o@gmail.com', avatar: 'https://i.pravatar.cc/40?img=15' },
  { id: 'c4', name: 'Sophie Chen', email: 'sophie.chen@icloud.com', avatar: 'https://i.pravatar.cc/40?img=9' },
  { id: 'c5', name: 'David Harrington', email: 'd.harrington@fastmail.com', avatar: 'https://i.pravatar.cc/40?img=22' },
  { id: 'c6', name: 'Nina Petrov', email: 'nina.p@mailbox.org', avatar: 'https://i.pravatar.cc/40?img=20' },
  { id: 'c7', name: 'Ravi Sharma', email: 'ravi.sharma@ymail.com', avatar: 'https://i.pravatar.cc/40?img=33' },
  { id: 'c8', name: 'Claire Dubois', email: 'claire.d@laposte.net', avatar: 'https://i.pravatar.cc/40?img=25' },
  { id: 'c9', name: 'Tom Bergström', email: 'tom.berg@protonmail.com', avatar: 'https://i.pravatar.cc/40?img=44' },
  { id: 'c10', name: 'Amara Osei', email: 'amara.osei@gmail.com', avatar: 'https://i.pravatar.cc/40?img=47' },
  { id: 'c11', name: 'Lucas Fernandez', email: 'lucas.f@yahoo.com', avatar: 'https://i.pravatar.cc/40?img=53' },
  { id: 'c12', name: 'Priya Mehta', email: 'priya.mehta@outlook.com', avatar: 'https://i.pravatar.cc/40?img=16' },
];

const addresses: Address[] = [
  {
    name: 'Marcus Holloway', line1: '1847 Pine Street', city: 'Portland', state: 'OR', zip: '97201', country: 'United States', phone: '+1 (503) 555-0142',
  },
  {
    name: 'Elena Vasquez', line1: '3205 Lakeview Drive', line2: 'Apt 4B', city: 'Austin', state: 'TX', zip: '78701', country: 'United States', phone: '+1 (512) 555-0187',
  },
  {
    name: 'James Okonkwo', line1: '882 Meridian Avenue', city: 'Chicago', state: 'IL', zip: '60601', country: 'United States', phone: '+1 (312) 555-0293',
  },
  {
    name: 'Sophie Chen', line1: '4460 Ocean View Blvd', city: 'San Diego', state: 'CA', zip: '92101', country: 'United States', phone: '+1 (619) 555-0318',
  },
  {
    name: 'David Harrington', line1: '1122 Beacon Hill Road', line2: 'Suite 300', city: 'Boston', state: 'MA', zip: '02101', country: 'United States', phone: '+1 (617) 555-0467',
  },
  {
    name: 'Nina Petrov', line1: '2090 Cedar Lane', city: 'Denver', state: 'CO', zip: '80201', country: 'United States', phone: '+1 (303) 555-0589',
  },
  {
    name: 'Ravi Sharma', line1: '765 Riverside Terrace', city: 'Seattle', state: 'WA', zip: '98101', country: 'United States', phone: '+1 (206) 555-0721',
  },
  {
    name: 'Claire Dubois', line1: '1108 French Quarter Lane', city: 'New Orleans', state: 'LA', zip: '70112', country: 'United States', phone: '+1 (504) 555-0844',
  },
  {
    name: 'Tom Bergström', line1: '3340 Nordic Way', city: 'Minneapolis', state: 'MN', zip: '55401', country: 'United States', phone: '+1 (612) 555-0912',
  },
  {
    name: 'Amara Osei', line1: '5590 Savanna Road', city: 'Atlanta', state: 'GA', zip: '30301', country: 'United States', phone: '+1 (404) 555-0163',
  },
  {
    name: 'Lucas Fernandez', line1: '2801 Coral Cay Drive', city: 'Miami', state: 'FL', zip: '33101', country: 'United States', phone: '+1 (305) 555-0275',
  },
  {
    name: 'Priya Mehta', line1: '912 Liberty Street', line2: 'Floor 5', city: 'Philadelphia', state: 'PA', zip: '19101', country: 'United States', phone: '+1 (215) 555-0386',
  },
];

const products = [
  { id: 'p1', name: 'Merino Wool Crew Sweater', sku: 'MW-CRW-M-NVY', price: 89.00, quantity: 2, image: 'https://picsum.photos/seed/sweater/80/80' },
  { id: 'p2', name: 'Canvas Weekender Bag', sku: 'CV-BAG-WD-TAN', price: 145.00, quantity: 1, image: 'https://picsum.photos/seed/bag/80/80' },
  { id: 'p3', name: 'Ceramic Pour-Over Set', sku: 'CR-PO-SET-BLK', price: 68.00, quantity: 1, image: 'https://picsum.photos/seed/coffee/80/80' },
  { id: 'p4', name: 'Leather Card Holder', sku: 'LT-CH-RFL-BRN', price: 35.00, quantity: 3, image: 'https://picsum.photos/seed/wallet/80/80' },
  { id: 'p5', name: 'Japanese Cedar Candle', sku: 'HM-CN-CDR-SML', price: 28.00, quantity: 2, image: 'https://picsum.photos/seed/candle/80/80' },
  { id: 'p6', name: 'Linen Duvet Cover Set', sku: 'LN-DV-Q-IVO', price: 195.00, quantity: 1, image: 'https://picsum.photos/seed/linen/80/80' },
  { id: 'p7', name: 'Stainless Steel Water Bottle', sku: 'KT-WB-750-SLV', price: 42.00, quantity: 2, image: 'https://picsum.photos/seed/bottle/80/80' },
  { id: 'p8', name: 'Minimalist Desk Clock', sku: 'HM-CLK-DSK-BRS', price: 75.00, quantity: 1, image: 'https://picsum.photos/seed/clock/80/80' },
  { id: 'p9', name: 'Organic Cotton Tote', sku: 'TX-TOT-ORG-LGE', price: 32.00, quantity: 4, image: 'https://picsum.photos/seed/tote/80/80' },
  { id: 'p10', name: 'Walnut Phone Stand', sku: 'HM-PH-ST-WLT', price: 55.00, quantity: 1, image: 'https://picsum.photos/seed/stand/80/80' },
];

function createOrder(index: number): Order {
  const customer = customers[index % customers.length]!;
  const address = addresses[index % addresses.length]!;
  const statuses = ['pending', 'processing', 'shipped', 'delivered', 'delivered', 'delivered', 'cancelled'] as const;
  const paymentStatuses = ['paid', 'paid', 'paid', 'pending', 'refunded'] as const;
  const paymentMethods = ['card', 'paypal', 'bank', 'cod'] as const;
  const status = statuses[index % statuses.length]!;
  const paymentStatus = paymentStatuses[index % paymentStatuses.length]!;
  const paymentMethod = paymentMethods[index % paymentMethods.length]!;

  const itemCount = (index % 3) + 1;
  const items: OrderItem[] = products.slice(index % 5, (index % 5) + itemCount).map((p, i) => ({
    id: `oi-${index}-${i}`,
    productId: p.id,
    name: p.name,
    sku: p.sku,
    quantity: (index % 3) + 1,
    price: p.price,
    total: p.price * ((index % 3) + 1),
    image: p.image,
  }));

  const subtotal = items.reduce((s, i) => s + i.total, 0);
  const shipping = subtotal > 150 ? 0 : 8.95;
  const tax = subtotal * 0.0875;
  const discount = index % 4 === 0 ? subtotal * 0.1 : 0;
  const total = subtotal + shipping + tax - discount;

  const daysAgo = index * 0.8;
  const date = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString();

  const timeline: TimelineEvent[] = [
    { id: `t-${index}-1`, type: 'created', label: 'Order placed', timestamp: date, user: customer.name },
  ];

  if (paymentStatus === 'paid' || paymentMethod === 'cod') {
    timeline.push({ id: `t-${index}-2`, type: 'paid', label: 'Payment received', description: paymentMethod === 'card' ? 'Visa ending in 4242' : paymentMethod === 'paypal' ? 'PayPal' : paymentMethod === 'bank' ? 'Bank transfer' : 'Cash on delivery', timestamp: date, user: customer.name });
  }

  if (status === 'processing' || status === 'shipped' || status === 'delivered') {
    timeline.push({ id: `t-${index}-3`, type: 'processing', label: 'Processing started', timestamp: new Date(new Date(date).getTime() + 2 * 60 * 60 * 1000).toISOString(), user: 'System' });
  }

  if (status === 'shipped' || status === 'delivered') {
    const shipDate = new Date(new Date(date).getTime() + 24 * 60 * 60 * 1000).toISOString();
    timeline.push({ id: `t-${index}-4`, type: 'shipped', label: 'Shipped via UPS Ground', description: `Tracking: 1Z999AA10123456784${index}`, timestamp: shipDate, user: 'Warehouse' });
  }

  if (status === 'delivered') {
    const deliverDate = new Date(new Date(date).getTime() + 4 * 24 * 60 * 60 * 1000).toISOString();
    timeline.push({ id: `t-${index}-5`, type: 'delivered', label: 'Delivered', description: 'Left at front door', timestamp: deliverDate });
  }

  if (status === 'cancelled') {
    timeline.push({ id: `t-${index}-x`, type: 'cancelled', label: 'Order cancelled', description: 'Customer requested cancellation', timestamp: new Date(new Date(date).getTime() + 12 * 60 * 60 * 1000).toISOString(), user: customer.name });
  }

  const order: Order = {
    id: `ord-${String(1000 + index).padStart(4, '0')}`,
    orderNumber: `#${String(10000 + index)}`,
    customer,
    date,
    status,
    paymentStatus,
    paymentMethod,
    items,
    subtotal,
    shipping,
    tax,
    discount,
    total,
    shippingAddress: address,
    billingAddress: { ...address, name: customer.name } as Address,
    ...((status === 'shipped' || status === 'delivered') && {
      trackingNumber: `1Z999AA10123456784${index}`,
    }),
    timeline,
  };
  return order;
}

export const orders: Order[] = Array.from({ length: 48 }, (_, i) => createOrder(i));

export const orderStats = {
  total: orders.length,
  pending: orders.filter(o => o.status === 'pending').length,
  processing: orders.filter(o => o.status === 'processing').length,
  shipped: orders.filter(o => o.status === 'shipped').length,
  delivered: orders.filter(o => o.status === 'delivered').length,
  cancelled: orders.filter(o => o.status === 'cancelled').length,
};
