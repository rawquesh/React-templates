export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  totalSpend: number;
  orderCount: number;
  averageOrderValue: number;
  lastOrderDate: string;
  firstOrderDate: string;
  status: 'active' | 'inactive' | 'new';
  tags: string[];
  notes?: string;
  address: {
    city: string;
    state: string;
    country: string;
  };
  loyaltyTier: 'bronze' | 'silver' | 'gold' | 'platinum';
}

export const customers: Customer[] = [
  { id: 'c1', name: 'Marcus Holloway', email: 'marcus.holloway@proton.me', phone: '+1 (503) 555-0142', avatar: 'https://i.pravatar.cc/80?img=12', totalSpend: 1847.50, orderCount: 14, averageOrderValue: 132.00, lastOrderDate: '2024-11-18T14:22:00Z', firstOrderDate: '2023-03-12T09:15:00Z', status: 'active', tags: ['repeat-buyer', 'loyal'], notes: 'Prefers expedited shipping. Responsive to new product emails.', address: { city: 'Portland', state: 'OR', country: 'United States' }, loyaltyTier: 'gold' },
  { id: 'c2', name: 'Elena Vasquez', email: 'elena.v@outlook.com', phone: '+1 (512) 555-0187', avatar: 'https://i.pravatar.cc/80?img=5', totalSpend: 4203.00, orderCount: 31, averageOrderValue: 135.58, lastOrderDate: '2024-11-20T10:05:00Z', firstOrderDate: '2022-11-01T08:00:00Z', status: 'active', tags: ['vip', 'repeat-buyer', 'influencer'], notes: 'Top-tier customer. Posts product reviews on social media.', address: { city: 'Austin', state: 'TX', country: 'United States' }, loyaltyTier: 'platinum' },
  { id: 'c3', name: 'James Okonkwo', email: 'james.o@gmail.com', phone: '+1 (312) 555-0293', avatar: 'https://i.pravatar.cc/80?img=15', totalSpend: 567.80, orderCount: 4, averageOrderValue: 141.95, lastOrderDate: '2024-10-25T16:30:00Z', firstOrderDate: '2024-07-18T11:20:00Z', status: 'active', tags: ['repeat-buyer'], address: { city: 'Chicago', state: 'IL', country: 'United States' }, loyaltyTier: 'silver' },
  { id: 'c4', name: 'Sophie Chen', email: 'sophie.chen@icloud.com', phone: '+1 (619) 555-0318', avatar: 'https://i.pravatar.cc/80?img=9', totalSpend: 2340.00, orderCount: 19, averageOrderValue: 123.16, lastOrderDate: '2024-11-15T09:45:00Z', firstOrderDate: '2023-08-22T10:00:00Z', status: 'active', tags: ['repeat-buyer', 'gift-buyer'], notes: 'Often orders gift-wrapped items for birthdays and holidays.', address: { city: 'San Diego', state: 'CA', country: 'United States' }, loyaltyTier: 'gold' },
  { id: 'c5', name: 'David Harrington', email: 'd.harrington@fastmail.com', phone: '+1 (617) 555-0467', avatar: 'https://i.pravatar.cc/80?img=22', totalSpend: 189.00, orderCount: 2, averageOrderValue: 94.50, lastOrderDate: '2024-09-10T13:15:00Z', firstOrderDate: '2024-09-10T13:15:00Z', status: 'inactive', tags: ['one-time'], address: { city: 'Boston', state: 'MA', country: 'United States' }, loyaltyTier: 'bronze' },
  { id: 'c6', name: 'Nina Petrov', email: 'nina.p@mailbox.org', phone: '+1 (303) 555-0589', avatar: 'https://i.pravatar.cc/80?img=20', totalSpend: 987.40, orderCount: 7, averageOrderValue: 141.06, lastOrderDate: '2024-11-19T17:00:00Z', firstOrderDate: '2024-04-05T08:30:00Z', status: 'active', tags: ['repeat-buyer'], address: { city: 'Denver', state: 'CO', country: 'United States' }, loyaltyTier: 'silver' },
  { id: 'c7', name: 'Ravi Sharma', email: 'ravi.sharma@ymail.com', phone: '+1 (206) 555-0721', avatar: 'https://i.pravatar.cc/80?img=33', totalSpend: 3562.80, orderCount: 24, averageOrderValue: 148.45, lastOrderDate: '2024-11-21T11:30:00Z', firstOrderDate: '2023-05-17T09:00:00Z', status: 'active', tags: ['vip', 'repeat-buyer'], address: { city: 'Seattle', state: 'WA', country: 'United States' }, loyaltyTier: 'platinum' },
  { id: 'c8', name: 'Claire Dubois', email: 'claire.d@laposte.net', phone: '+1 (504) 555-0844', avatar: 'https://i.pravatar.cc/80?img=25', totalSpend: 432.00, orderCount: 3, averageOrderValue: 144.00, lastOrderDate: '2024-10-02T14:00:00Z', firstOrderDate: '2024-06-15T10:30:00Z', status: 'active', tags: ['repeat-buyer'], address: { city: 'New Orleans', state: 'LA', country: 'United States' }, loyaltyTier: 'silver' },
  { id: 'c9', name: 'Tom Bergström', email: 'tom.berg@protonmail.com', phone: '+1 (612) 555-0912', avatar: 'https://i.pravatar.cc/80?img=44', totalSpend: 215.60, orderCount: 2, averageOrderValue: 107.80, lastOrderDate: '2024-08-20T09:15:00Z', firstOrderDate: '2024-08-20T09:15:00Z', status: 'inactive', tags: ['one-time'], address: { city: 'Minneapolis', state: 'MN', country: 'United States' }, loyaltyTier: 'bronze' },
  { id: 'c10', name: 'Amara Osei', email: 'amara.osei@gmail.com', phone: '+1 (404) 555-0163', avatar: 'https://i.pravatar.cc/80?img=47', totalSpend: 1654.00, orderCount: 11, averageOrderValue: 150.36, lastOrderDate: '2024-11-17T15:45:00Z', firstOrderDate: '2023-12-08T11:00:00Z', status: 'active', tags: ['repeat-buyer', 'loyal'], address: { city: 'Atlanta', state: 'GA', country: 'United States' }, loyaltyTier: 'gold' },
  { id: 'c11', name: 'Lucas Fernandez', email: 'lucas.f@yahoo.com', phone: '+1 (305) 555-0275', avatar: 'https://i.pravatar.cc/80?img=53', totalSpend: 3120.50, orderCount: 22, averageOrderValue: 141.84, lastOrderDate: '2024-11-22T08:20:00Z', firstOrderDate: '2023-02-28T10:00:00Z', status: 'active', tags: ['vip', 'repeat-buyer'], address: { city: 'Miami', state: 'FL', country: 'United States' }, loyaltyTier: 'platinum' },
  { id: 'c12', name: 'Priya Mehta', email: 'priya.mehta@outlook.com', phone: '+1 (215) 555-0386', avatar: 'https://i.pravatar.cc/80?img=16', totalSpend: 789.00, orderCount: 6, averageOrderValue: 131.50, lastOrderDate: '2024-11-14T12:00:00Z', firstOrderDate: '2024-05-22T09:30:00Z', status: 'active', tags: ['repeat-buyer'], address: { city: 'Philadelphia', state: 'PA', country: 'United States' }, loyaltyTier: 'silver' },
  { id: 'c13', name: 'Oliver Park', email: 'oliver.park@naver.com', avatar: 'https://i.pravatar.cc/80?img=60', totalSpend: 1240.00, orderCount: 8, averageOrderValue: 155.00, lastOrderDate: '2024-11-16T10:00:00Z', firstOrderDate: '2024-02-10T11:30:00Z', status: 'active', tags: ['repeat-buyer'], address: { city: 'San Jose', state: 'CA', country: 'United States' }, loyaltyTier: 'gold' },
  { id: 'c14', name: 'Isabella Romano', email: 'isabella.romano@gmail.com', avatar: 'https://i.pravatar.cc/80?img=26', totalSpend: 445.00, orderCount: 3, averageOrderValue: 148.33, lastOrderDate: '2024-10-30T14:20:00Z', firstOrderDate: '2024-08-05T08:45:00Z', status: 'active', tags: ['repeat-buyer'], address: { city: 'Phoenix', state: 'AZ', country: 'United States' }, loyaltyTier: 'silver' },
  { id: 'c15', name: 'Wei Zhang', email: 'wei.zhang@outlook.com', avatar: 'https://i.pravatar.cc/80?img=65', totalSpend: 89.00, orderCount: 1, averageOrderValue: 89.00, lastOrderDate: '2024-11-10T16:00:00Z', firstOrderDate: '2024-11-10T16:00:00Z', status: 'new', tags: ['new-customer'], address: { city: 'Los Angeles', state: 'CA', country: 'United States' }, loyaltyTier: 'bronze' },
];

export const customerStats = {
  total: customers.length,
  active: customers.filter(c => c.status === 'active').length,
  inactive: customers.filter(c => c.status === 'inactive').length,
  new: customers.filter(c => c.status === 'new').length,
  totalRevenue: customers.reduce((s, c) => s + c.totalSpend, 0),
  averageSpend: customers.reduce((s, c) => s + c.totalSpend, 0) / customers.length,
};
