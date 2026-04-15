// Re-export types
export * from './types';

// ============================================
// PLANS
// ============================================
export const plans = [
  {
    id: 'plan_001',
    name: 'Basic',
    price: 29,
    billingCycle: 'monthly' as const,
    features: ['Access to gym floor', 'Locker room access', 'Free WiFi', '1 free group class/week'],
    color: '#94a3b8',
    memberCount: 312,
    description: 'Perfect for beginners starting their fitness journey.',
    maxClasses: 4,
    maxTrainers: 0,
    isPopular: false,
  },
  {
    id: 'plan_002',
    name: 'Standard',
    price: 59,
    billingCycle: 'monthly' as const,
    features: ['Everything in Basic', 'Unlimited group classes', 'Sauna access', 'Nutrition app access', 'Guest passes (2/month)'],
    color: '#3b82f6',
    memberCount: 524,
    description: 'Our most popular plan for dedicated fitness enthusiasts.',
    maxClasses: 999,
    maxTrainers: 0,
    isPopular: true,
  },
  {
    id: 'plan_003',
    name: 'Premium',
    price: 99,
    billingCycle: 'monthly' as const,
    features: ['Everything in Standard', 'Priority booking', 'Premium locker', 'Access to rooftop deck', 'Monthly body scan', 'Free smoothie'],
    color: '#8b5cf6',
    memberCount: 186,
    description: 'For members who want the complete premium experience.',
    maxClasses: 999,
    maxTrainers: 1,
    isPopular: false,
  },
  {
    id: 'plan_004',
    name: 'Elite Personal',
    price: 199,
    billingCycle: 'monthly' as const,
    features: ['Everything in Premium', '4 personal training sessions/month', 'Custom workout plan', 'Diet consultation', 'VIP lounge access', 'Priority parking'],
    color: '#f59e0b',
    memberCount: 48,
    description: 'The ultimate coaching experience with dedicated personal trainers.',
    maxClasses: 999,
    maxTrainers: 2,
    isPopular: false,
  },
  {
    id: 'plan_005',
    name: 'Corporate',
    price: 45,
    billingCycle: 'monthly' as const,
    features: ['Everything in Standard', 'Company dashboard', 'Employee wellness reports', 'Dedicated account manager', 'On-site health checks'],
    color: '#10b981',
    memberCount: 134,
    description: 'Tailored wellness programs for businesses and teams.',
    maxClasses: 999,
    maxTrainers: 0,
    isPopular: false,
  },
];

// ============================================
// BRANCHES
// ============================================
export const branches = [
  {
    id: 'branch_001',
    name: 'FitCore Downtown',
    address: '142 Market Street, Financial District',
    city: 'San Francisco, CA',
    phone: '(415) 555-0142',
    email: 'downtown@fitcore.gym',
    managerName: 'Sophia Martinez',
    status: 'open' as const,
    openTime: '05:00',
    closeTime: '23:00',
    memberCount: 487,
    trainerCount: 18,
    classCount: 34,
    monthlyRevenue: 42850,
    occupancyRate: 78,
    features: ['Cardio Zone', 'Free Weights', 'Group Studios', 'Sauna', 'Roof Deck', 'Café'],
  },
  {
    id: 'branch_002',
    name: 'FitCore Marina',
    address: '2201 Chestnut Street',
    city: 'Marina District, CA',
    phone: '(415) 555-0221',
    email: 'marina@fitcore.gym',
    managerName: 'James Chen',
    status: 'open' as const,
    openTime: '06:00',
    closeTime: '22:00',
    memberCount: 312,
    trainerCount: 12,
    classCount: 22,
    monthlyRevenue: 28400,
    occupancyRate: 65,
    features: ['Cardio Zone', 'Free Weights', 'Group Studios', 'Pool', 'Spa'],
  },
  {
    id: 'branch_003',
    name: 'FitCore SoMa',
    address: '88 Brannan Street',
    city: 'SoMa, San Francisco, CA',
    phone: '(415) 555-0088',
    email: 'soma@fitcore.gym',
    managerName: 'Aisha Johnson',
    status: 'open' as const,
    openTime: '05:30',
    closeTime: '23:30',
    memberCount: 623,
    trainerCount: 24,
    classCount: 42,
    monthlyRevenue: 56700,
    occupancyRate: 85,
    features: ['Cardio Zone', 'Free Weights', 'Group Studios', 'Sauna', 'CrossFit Box', 'Basketball Court'],
  },
  {
    id: 'branch_004',
    name: 'FitCore Palo Alto',
    address: '555 University Avenue',
    city: 'Palo Alto, CA',
    phone: '(650) 555-0555',
    email: 'paloalto@fitcore.gym',
    managerName: 'Robert Kim',
    status: 'renovating' as const,
    openTime: '06:00',
    closeTime: '22:00',
    memberCount: 198,
    trainerCount: 8,
    classCount: 16,
    monthlyRevenue: 19200,
    occupancyRate: 42,
    features: ['Cardio Zone', 'Free Weights', 'Group Studios', 'Yoga Room'],
  },
];

// ============================================
// TRAINERS
// ============================================
export const trainers = [
  {
    id: 'trainer_001',
    firstName: 'Marcus',
    lastName: 'Thompson',
    email: 'marcus.t@fitcore.gym',
    phone: '(415) 555-2001',
    status: 'available' as const,
    branchId: 'branch_001',
    specializations: ['CrossFit', 'HIIT', 'Functional Training'],
    experience: 8,
    rating: 4.9,
    totalMembers: 42,
    classesCount: 12,
    certifications: ['NASM-CPT', 'CrossFit L3', 'TRX Certified'],
    bio: 'Former collegiate athlete turned certified CrossFit specialist. Marcus brings high energy and proven results to every session.',
    joinDate: '2019-03-15',
    hourlyRate: 85,
  },
  {
    id: 'trainer_002',
    firstName: 'Elena',
    lastName: 'Rodriguez',
    email: 'elena.r@fitcore.gym',
    phone: '(415) 555-2002',
    status: 'available' as const,
    branchId: 'branch_001',
    specializations: ['Yoga', 'Pilates', 'Meditation'],
    experience: 12,
    rating: 4.8,
    totalMembers: 38,
    classesCount: 18,
    certifications: ['RYT-500', 'Polestar Pilates', 'Yoga Alliance E-RYT'],
    bio: 'A decade of yoga instruction from studios in Bali and New York. Elena specializes in restorative practices and mindful movement.',
    joinDate: '2018-01-10',
    hourlyRate: 75,
  },
  {
    id: 'trainer_003',
    firstName: 'Kevin',
    lastName: 'Park',
    email: 'kevin.p@fitcore.gym',
    phone: '(415) 555-2003',
    status: 'busy' as const,
    branchId: 'branch_003',
    specializations: ['Strength Training', 'Bodybuilding', 'Powerlifting'],
    experience: 6,
    rating: 4.7,
    totalMembers: 55,
    classesCount: 8,
    certifications: ['NSCA-CSCS', 'USA Weightlifting'],
    bio: 'National powerlifting competitor with a passion for building strength. Kevin has helped dozens of clients achieve their first pull-up and beyond.',
    joinDate: '2020-06-01',
    hourlyRate: 90,
  },
  {
    id: 'trainer_004',
    firstName: 'Priya',
    lastName: 'Sharma',
    email: 'priya.s@fitcore.gym',
    phone: '(415) 555-2004',
    status: 'available' as const,
    branchId: 'branch_002',
    specializations: ['Spinning', 'Cardio', 'Zumba'],
    experience: 5,
    rating: 4.6,
    totalMembers: 30,
    classesCount: 15,
    certifications: ['Spinning Certified', 'AFAA Group Fitness', 'Zumba B1'],
    bio: 'Certified cardio queen who brings rhythm and motivation to every class. Priya\'s spinning sessions are always packed.',
    joinDate: '2021-02-20',
    hourlyRate: 65,
  },
  {
    id: 'trainer_005',
    firstName: 'Daniel',
    lastName: 'Okafor',
    email: 'daniel.o@fitcore.gym',
    phone: '(415) 555-2005',
    status: 'available' as const,
    branchId: 'branch_003',
    specializations: ['Boxing', 'MMA Conditioning', 'Self Defense'],
    experience: 10,
    rating: 4.9,
    totalMembers: 48,
    classesCount: 10,
    certifications: ['USA Boxing', 'NASM-CPT', 'First Aid/CPR'],
    bio: 'Former amateur boxing champion and self-defense instructor. Daniel combines combat sports conditioning with practical self-defense techniques.',
    joinDate: '2017-09-01',
    hourlyRate: 95,
  },
  {
    id: 'trainer_006',
    firstName: 'Sarah',
    lastName: 'Nakamura',
    email: 'sarah.n@fitcore.gym',
    phone: '(415) 555-2006',
    status: 'away' as const,
    branchId: 'branch_001',
    specializations: ['Pre/Post Natal', 'Senior Fitness', 'Rehabilitation'],
    experience: 9,
    rating: 4.8,
    totalMembers: 25,
    classesCount: 6,
    certifications: ['ACE-CPT', 'Pre/Post Natal Certified', 'AFAA Senior Fitness'],
    bio: 'Specializes in helping new moms regain strength and older adults stay active. Sarah creates safe, effective programs for all life stages.',
    joinDate: '2019-08-15',
    hourlyRate: 70,
  },
  {
    id: 'trainer_007',
    firstName: 'Carlos',
    lastName: 'Mendez',
    email: 'carlos.m@fitcore.gym',
    phone: '(415) 555-2007',
    status: 'available' as const,
    branchId: 'branch_002',
    specializations: ['HIIT', 'Circuit Training', 'Sports Conditioning'],
    experience: 7,
    rating: 4.7,
    totalMembers: 35,
    classesCount: 14,
    certifications: ['NASM-CPT', 'TRX Certified', 'KiS Motion'],
    bio: 'High-intensity specialist with a background in collegiate sports. Carlos designs metabolic conditioning programs that deliver results.',
    joinDate: '2020-11-05',
    hourlyRate: 80,
  },
  {
    id: 'trainer_008',
    firstName: 'Maya',
    lastName: 'Patel',
    email: 'maya.p@fitcore.gym',
    phone: '(415) 555-2008',
    status: 'busy' as const,
    branchId: 'branch_003',
    specializations: ['Nutrition Coaching', 'Weight Management', 'Lifestyle Coaching'],
    experience: 6,
    rating: 4.9,
    totalMembers: 60,
    classesCount: 4,
    certifications: ['Precision Nutrition L2', 'NASM-CPT', 'Wellness Coach'],
    bio: 'Combines fitness training with evidence-based nutrition coaching. Maya takes a holistic approach to help clients transform their lifestyles.',
    joinDate: '2021-05-10',
    hourlyRate: 100,
  },
];

// ============================================
// CLASSES
// ============================================
export const classes = [
  { id: 'cls_001', name: 'Power Vinyasa Yoga', category: 'yoga' as const, trainerId: 'trainer_002', branchId: 'branch_001', dayOfWeek: 1, startTime: '07:00', endTime: '08:00', capacity: 25, enrolled: 22, room: 'Studio A', status: 'scheduled' as const, color: '#8b5cf6', description: 'Dynamic flow linking breath with movement through power yoga sequences.' },
  { id: 'cls_002', name: 'HIIT Blast', category: 'hiit' as const, trainerId: 'trainer_001', branchId: 'branch_001', dayOfWeek: 1, startTime: '12:00', endTime: '12:45', capacity: 20, enrolled: 20, room: 'Training Floor', status: 'scheduled' as const, color: '#ef4444', description: 'High-intensity interval training to torch calories and build endurance.' },
  { id: 'cls_003', name: 'Spin & Burn', category: 'spinning' as const, trainerId: 'trainer_004', branchId: 'branch_002', dayOfWeek: 1, startTime: '06:30', endTime: '07:30', capacity: 30, enrolled: 28, room: 'Spin Studio', status: 'scheduled' as const, color: '#f59e0b', description: 'High-energy cycling class with sprint intervals and hill climbs.' },
  { id: 'cls_004', name: 'Strength Foundations', category: 'strength' as const, trainerId: 'trainer_003', branchId: 'branch_003', dayOfWeek: 1, startTime: '08:00', endTime: '09:00', capacity: 15, enrolled: 14, room: 'Power Zone', status: 'scheduled' as const, color: '#3b82f6', description: 'Build foundational strength with compound movements and progressive overload.' },
  { id: 'cls_005', name: 'Morning Flow Yoga', category: 'yoga' as const, trainerId: 'trainer_002', branchId: 'branch_001', dayOfWeek: 2, startTime: '06:30', endTime: '07:30', capacity: 25, enrolled: 18, room: 'Studio A', status: 'scheduled' as const, color: '#8b5cf6', description: 'Gentle morning yoga to energize your day with mindful stretching.' },
  { id: 'cls_006', name: 'Boxing Bootcamp', category: 'strength' as const, trainerId: 'trainer_005', branchId: 'branch_003', dayOfWeek: 2, startTime: '18:00', endTime: '19:00', capacity: 20, enrolled: 19, room: 'Boxing Ring', status: 'scheduled' as const, color: '#ef4444', description: 'Combines boxing technique with conditioning drills for a full-body workout.' },
  { id: 'cls_007', name: 'Pilates Core', category: 'pilates' as const, trainerId: 'trainer_006', branchId: 'branch_001', dayOfWeek: 3, startTime: '09:00', endTime: '10:00', capacity: 18, enrolled: 15, room: 'Studio B', status: 'scheduled' as const, color: '#10b981', description: 'Core-focused Pilates class using reformers and mat work.' },
  { id: 'cls_008', name: 'Zumba Party', category: 'zumba' as const, trainerId: 'trainer_004', branchId: 'branch_002', dayOfWeek: 3, startTime: '17:30', endTime: '18:30', capacity: 35, enrolled: 30, room: 'Dance Studio', status: 'scheduled' as const, color: '#06b6d4', description: 'Dance your way to fitness with Latin-inspired choreography.' },
  { id: 'cls_009', name: 'CrossFit WOD', category: 'crossfit' as const, trainerId: 'trainer_001', branchId: 'branch_003', dayOfWeek: 4, startTime: '07:00', endTime: '08:00', capacity: 16, enrolled: 16, room: 'CrossFit Box', status: 'scheduled' as const, color: '#ef4444', description: 'Daily CrossFit workout combining weightlifting, gymnastics, and cardio.' },
  { id: 'cls_010', name: 'Cardio Kickboxing', category: 'cardio' as const, trainerId: 'trainer_005', branchId: 'branch_003', dayOfWeek: 5, startTime: '12:00', endTime: '13:00', capacity: 25, enrolled: 23, room: 'Boxing Ring', status: 'scheduled' as const, color: '#ef4444', description: 'Punch and kick your way through an intense cardio session.' },
  { id: 'cls_011', name: 'Restorative Yoga', category: 'yoga' as const, trainerId: 'trainer_002', branchId: 'branch_001', dayOfWeek: 5, startTime: '19:00', endTime: '20:15', capacity: 20, enrolled: 16, room: 'Studio A', status: 'scheduled' as const, color: '#8b5cf6', description: 'Deeply relaxing yoga with supported poses for stress relief.' },
  { id: 'cls_012', name: 'TRX Circuit', category: 'strength' as const, trainerId: 'trainer_007', branchId: 'branch_002', dayOfWeek: 6, startTime: '08:00', endTime: '09:00', capacity: 12, enrolled: 11, room: 'TRX Zone', status: 'scheduled' as const, color: '#3b82f6', description: 'Suspension training circuit using bodyweight for functional strength.' },
  { id: 'cls_013', name: 'Weekend HIIT', category: 'hiit' as const, trainerId: 'trainer_007', branchId: 'branch_003', dayOfWeek: 6, startTime: '10:00', endTime: '11:00', capacity: 25, enrolled: 24, room: 'Training Floor', status: 'scheduled' as const, color: '#ef4444', description: 'Weekend special: extra-long HIIT session to end the week strong.' },
  { id: 'cls_014', name: 'Sunday Spin', category: 'spinning' as const, trainerId: 'trainer_004', branchId: 'branch_002', dayOfWeek: 0, startTime: '09:00', endTime: '10:00', capacity: 30, enrolled: 20, room: 'Spin Studio', status: 'scheduled' as const, color: '#f59e0b', description: 'Leisurely Sunday ride to stay active on rest days.' },
];

// ============================================
// MEMBERS
// ============================================
export const members = [
  { id: 'mem_001', firstName: 'Olivia', lastName: 'Bennett', email: 'olivia.b@gmail.com', phone: '(415) 555-3001', status: 'active' as const, planId: 'plan_002', branchId: 'branch_001', trainerId: 'trainer_001', joinDate: '2024-03-15', renewalDate: '2026-04-15', dateOfBirth: '1992-08-22', gender: 'female' as const, address: '789 Pine Street, SF', emergencyContact: { name: 'Michael Bennett', phone: '(415) 555-9001', relation: 'Spouse' }, goals: 'Marathon training, strength building', notes: 'Prefers morning sessions', attendanceRate: 87, totalVisits: 142, height: '5\'6"', weight: '135 lbs' },
  { id: 'mem_002', firstName: 'Nathan', lastName: 'Rivera', email: 'nathan.r@outlook.com', phone: '(415) 555-3002', status: 'active' as const, planId: 'plan_004', branchId: 'branch_003', trainerId: 'trainer_003', joinDate: '2023-11-08', renewalDate: '2026-05-08', dateOfBirth: '1988-04-17', gender: 'male' as const, address: '321 Oak Avenue, Oakland', emergencyContact: { name: 'Lisa Rivera', phone: '(415) 555-9002', relation: 'Sister' }, goals: 'Powerlifting competition prep', notes: 'Very dedicated, never misses sessions', attendanceRate: 95, totalVisits: 218, height: '6\'1"', weight: '195 lbs' },
  { id: 'mem_003', firstName: 'Emma', lastName: 'Chen', email: 'emma.chen@yahoo.com', phone: '(415) 555-3003', status: 'active' as const, planId: 'plan_003', branchId: 'branch_001', trainerId: 'trainer_002', joinDate: '2024-07-01', renewalDate: '2026-04-01', dateOfBirth: '1995-12-03', gender: 'female' as const, address: '456 Walnut Drive, SF', emergencyContact: { name: 'David Chen', phone: '(415) 555-9003', relation: 'Father' }, goals: 'Flexibility and stress management', notes: 'Loves yoga and meditation', attendanceRate: 92, totalVisits: 98, height: '5\'4"', weight: '118 lbs' },
  { id: 'mem_004', firstName: 'Jordan', lastName: 'Kim', email: 'jordan.k@gmail.com', phone: '(415) 555-3004', status: 'active' as const, planId: 'plan_002', branchId: 'branch_002', joinDate: '2025-01-20', renewalDate: '2026-04-20', dateOfBirth: '1990-06-28', gender: 'male' as const, address: '88 Maple Lane, Berkeley', emergencyContact: { name: 'Min Kim', phone: '(415) 555-9004', relation: 'Mother' }, goals: 'Weight loss and cardio fitness', notes: 'Starting from beginner level', attendanceRate: 78, totalVisits: 65, height: '5\'9"', weight: '185 lbs' },
  { id: 'mem_005', firstName: 'Sophia', lastName: 'Williams', email: 'sophia.w@icloud.com', phone: '(415) 555-3005', status: 'active' as const, planId: 'plan_005', branchId: 'branch_003', trainerId: 'trainer_008', joinDate: '2024-09-15', renewalDate: '2026-04-15', dateOfBirth: '1987-03-11', gender: 'female' as const, address: '100 Tech Blvd, SF', emergencyContact: { name: 'Tom Williams', phone: '(415) 555-9005', relation: 'Husband' }, goals: 'Corporate wellness, stress relief', notes: 'Attending with company program', attendanceRate: 82, totalVisits: 112, height: '5\'7"', weight: '145 lbs' },
  { id: 'mem_006', firstName: 'Alex', lastName: 'Morgan', email: 'alex.m@gmail.com', phone: '(415) 555-3006', status: 'paused' as const, planId: 'plan_002', branchId: 'branch_001', joinDate: '2023-06-10', renewalDate: '2026-06-10', dateOfBirth: '1994-01-30', gender: 'male' as const, address: '200 Market St, SF', emergencyContact: { name: 'Sarah Morgan', phone: '(415) 555-9006', relation: 'Partner' }, goals: 'General fitness maintenance', notes: 'Paused membership for travel', attendanceRate: 71, totalVisits: 189, height: '5\'11"', weight: '170 lbs' },
  { id: 'mem_007', firstName: 'Isabella', lastName: 'Garcia', email: 'isabella.g@yahoo.com', phone: '(415) 555-3007', status: 'active' as const, planId: 'plan_001', branchId: 'branch_002', joinDate: '2025-02-14', renewalDate: '2026-04-14', dateOfBirth: '1998-09-05', gender: 'female' as const, address: '55 Valencia St, SF', emergencyContact: { name: 'Rosa Garcia', phone: '(415) 555-9007', relation: 'Mother' }, goals: 'Get in shape, build confidence', notes: 'New to fitness, needs encouragement', attendanceRate: 65, totalVisits: 42, height: '5\'3"', weight: '150 lbs' },
  { id: 'mem_008', firstName: 'Ryan', lastName: 'Patel', email: 'ryan.p@gmail.com', phone: '(415) 555-3008', status: 'active' as const, planId: 'plan_004', branchId: 'branch_003', trainerId: 'trainer_005', joinDate: '2024-05-22', renewalDate: '2026-05-22', dateOfBirth: '1985-11-20', gender: 'male' as const, address: '333 Spear St, SF', emergencyContact: { name: 'Priya Patel', phone: '(415) 555-9008', relation: 'Wife' }, goals: 'Boxing skills, self-defense', notes: 'Former martial artist returning to training', attendanceRate: 88, totalVisits: 156, height: '5\'10"', weight: '165 lbs' },
  { id: 'mem_009', firstName: 'Mia', lastName: 'Thompson', email: 'mia.t@outlook.com', phone: '(415) 555-3009', status: 'expired' as const, planId: 'plan_001', branchId: 'branch_001', joinDate: '2024-08-01', renewalDate: '2026-02-01', dateOfBirth: '1996-07-14', gender: 'female' as const, address: '77 Mission St, SF', emergencyContact: { name: 'John Thompson', phone: '(415) 555-9009', relation: 'Brother' }, goals: 'Post-injury rehabilitation', notes: 'Membership expired, needs renewal outreach', attendanceRate: 45, totalVisits: 67, height: '5\'5"', weight: '130 lbs' },
  { id: 'mem_010', firstName: 'Ethan', lastName: 'Nakamura', email: 'ethan.n@gmail.com', phone: '(415) 555-3010', status: 'active' as const, planId: 'plan_003', branchId: 'branch_001', trainerId: 'trainer_006', joinDate: '2024-10-10', renewalDate: '2026-04-10', dateOfBirth: '1991-02-28', gender: 'male' as const, address: '1200 California St, SF', emergencyContact: { name: 'Yuki Nakamura', phone: '(415) 555-9010', relation: 'Spouse' }, goals: 'Senior fitness, mobility', notes: 'Focus on joint health and flexibility', attendanceRate: 85, totalVisits: 88, height: '5\'8"', weight: '155 lbs' },
  { id: 'mem_011', firstName: 'Luna', lastName: 'Martinez', email: 'luna.m@yahoo.com', phone: '(415) 555-3011', status: 'active' as const, planId: 'plan_002', branchId: 'branch_002', trainerId: 'trainer_004', joinDate: '2025-03-01', renewalDate: '2026-04-01', dateOfBirth: '2000-05-18', gender: 'female' as const, address: '450 Divisadero St, SF', emergencyContact: { name: 'Carmen Martinez', phone: '(415) 555-9011', relation: 'Mother' }, goals: 'Zumba and dance fitness', notes: 'Loves group classes', attendanceRate: 90, totalVisits: 55, height: '5\'2"', weight: '125 lbs' },
  { id: 'mem_012', firstName: 'James', lastName: 'Wilson', email: 'james.w@gmail.com', phone: '(415) 555-3012', status: 'inactive' as const, planId: 'plan_001', branchId: 'branch_003', joinDate: '2024-01-15', renewalDate: '2026-01-15', dateOfBirth: '1989-10-07', gender: 'male' as const, address: '88 Howard St, SF', emergencyContact: { name: 'Diana Wilson', phone: '(415) 555-9012', relation: 'Partner' }, goals: 'General health improvement', notes: 'Hasn\'t visited in 45 days', attendanceRate: 30, totalVisits: 28, height: '6\'0"', weight: '210 lbs' },
  { id: 'mem_013', firstName: 'Aria', lastName: 'Lee', email: 'aria.l@icloud.com', phone: '(415) 555-3013', status: 'active' as const, planId: 'plan_005', branchId: 'branch_003', trainerId: 'trainer_008', joinDate: '2024-11-01', renewalDate: '2026-05-01', dateOfBirth: '1993-08-25', gender: 'female' as const, address: '500 Folsom St, SF', emergencyContact: { name: 'Kevin Lee', phone: '(415) 555-9013', relation: 'Brother' }, goals: 'Weight management, nutrition', notes: 'Very responsive to nutrition coaching', attendanceRate: 94, totalVisits: 105, height: '5\'4"', weight: '140 lbs' },
  { id: 'mem_014', firstName: 'Marcus', lastName: 'Davis', email: 'marcus.d@gmail.com', phone: '(415) 555-3014', status: 'active' as const, planId: 'plan_004', branchId: 'branch_003', trainerId: 'trainer_003', joinDate: '2024-04-20', renewalDate: '2026-04-20', dateOfBirth: '1986-12-12', gender: 'male' as const, address: '700 Harrison St, SF', emergencyContact: { name: 'Angela Davis', phone: '(415) 555-9014', relation: 'Wife' }, goals: 'Competitive powerlifting', notes: 'Training for regional competition', attendanceRate: 97, totalVisits: 202, height: '5\'9"', weight: '180 lbs' },
  { id: 'mem_015', firstName: 'Zoe', lastName: 'Anderson', email: 'zoe.a@yahoo.com', phone: '(415) 555-3015', status: 'active' as const, planId: 'plan_002', branchId: 'branch_001', joinDate: '2025-01-05', renewalDate: '2026-04-05', dateOfBirth: '1997-04-30', gender: 'female' as const, address: '225 Bush St, SF', emergencyContact: { name: 'Karen Anderson', phone: '(415) 555-9015', relation: 'Mother' }, goals: 'Full body toning', notes: 'Prefers afternoon classes', attendanceRate: 75, totalVisits: 78, height: '5\'6"', weight: '142 lbs' },
  { id: 'mem_016', firstName: 'Leo', lastName: 'Jackson', email: 'leo.j@gmail.com', phone: '(415) 555-3016', status: 'active' as const, planId: 'plan_001', branchId: 'branch_002', joinDate: '2025-02-28', renewalDate: '2026-04-28', dateOfBirth: '1999-07-08', gender: 'male' as const, address: '1600 Haight St, SF', emergencyContact: { name: 'Marcus Jackson', phone: '(415) 555-9016', relation: 'Father' }, goals: 'Build muscle mass', notes: 'Student, prefers budget plan', attendanceRate: 68, totalVisits: 38, height: '5\'7"', weight: '148 lbs' },
  { id: 'mem_017', firstName: 'Chloe', lastName: 'Taylor', email: 'chloe.t@outlook.com', phone: '(415) 555-3017', status: 'active' as const, planId: 'plan_003', branchId: 'branch_001', trainerId: 'trainer_002', joinDate: '2024-06-15', renewalDate: '2026-06-15', dateOfBirth: '1994-11-16', gender: 'female' as const, address: '3800 18th St, SF', emergencyContact: { name: 'Emily Taylor', phone: '(415) 555-9017', relation: 'Sister' }, goals: 'Mind-body wellness', notes: 'Very consistent with yoga practice', attendanceRate: 91, totalVisits: 134, height: '5\'5"', weight: '132 lbs' },
  { id: 'mem_018', firstName: 'Noah', lastName: 'Brown', email: 'noah.b@gmail.com', phone: '(415) 555-3018', status: 'active' as const, planId: 'plan_002', branchId: 'branch_003', trainerId: 'trainer_001', joinDate: '2024-09-08', renewalDate: '2026-04-08', dateOfBirth: '1991-01-22', gender: 'male' as const, address: '25 First St, SF', emergencyContact: { name: 'Lisa Brown', phone: '(415) 555-9018', relation: 'Partner' }, goals: 'CrossFit and functional fitness', notes: 'Has completed 50+ classes', attendanceRate: 89, totalVisits: 168, height: '6\'2"', weight: '200 lbs' },
  { id: 'mem_019', firstName: 'Lily', lastName: 'White', email: 'lily.w@icloud.com', phone: '(415) 555-3019', status: 'active' as const, planId: 'plan_001', branchId: 'branch_001', joinDate: '2025-03-10', renewalDate: '2026-04-10', dateOfBirth: '2001-09-03', gender: 'female' as const, address: '950 Mason St, SF', emergencyContact: { name: 'Grace White', phone: '(415) 555-9019', relation: 'Mother' }, goals: 'Improve cardio endurance', notes: 'Just started fitness journey', attendanceRate: 72, totalVisits: 32, height: '5\'3"', weight: '135 lbs' },
  { id: 'mem_020', firstName: 'Mason', lastName: 'Harris', email: 'mason.h@yahoo.com', phone: '(415) 555-3020', status: 'active' as const, planId: 'plan_005', branchId: 'branch_002', joinDate: '2024-12-01', renewalDate: '2026-06-01', dateOfBirth: '1988-06-14', gender: 'male' as const, address: '250 Embarcadero, SF', emergencyContact: { name: 'Jennifer Harris', phone: '(415) 555-9020', relation: 'Wife' }, goals: 'Corporate wellness goals', notes: 'Tech company partnership member', attendanceRate: 80, totalVisits: 62, height: '5\'10"', weight: '172 lbs' },
];

// ============================================
// PAYMENTS
// ============================================
export const payments = [
  { id: 'pay_001', memberId: 'mem_001', memberName: 'Olivia Bennett', planId: 'plan_002', planName: 'Standard', branchId: 'branch_001', amount: 59, status: 'paid' as const, date: '2026-03-15', dueDate: '2026-03-15', method: 'credit_card' as const, invoiceId: 'INV-2026-0315-001', notes: '' },
  { id: 'pay_002', memberId: 'mem_002', memberName: 'Nathan Rivera', planId: 'plan_004', planName: 'Elite Personal', branchId: 'branch_003', amount: 199, status: 'paid' as const, date: '2026-03-08', dueDate: '2026-03-08', method: 'bank_transfer' as const, invoiceId: 'INV-2026-0308-002', notes: '' },
  { id: 'pay_003', memberId: 'mem_003', memberName: 'Emma Chen', planId: 'plan_003', planName: 'Premium', branchId: 'branch_001', amount: 99, status: 'paid' as const, date: '2026-03-01', dueDate: '2026-03-01', method: 'credit_card' as const, invoiceId: 'INV-2026-0301-003', notes: '' },
  { id: 'pay_004', memberId: 'mem_004', memberName: 'Jordan Kim', planId: 'plan_002', planName: 'Standard', branchId: 'branch_002', amount: 59, status: 'pending' as const, date: '2026-04-20', dueDate: '2026-04-20', method: 'credit_card' as const, invoiceId: 'INV-2026-0420-004', notes: '' },
  { id: 'pay_005', memberId: 'mem_005', memberName: 'Sophia Williams', planId: 'plan_005', planName: 'Corporate', branchId: 'branch_003', amount: 45, status: 'paid' as const, date: '2026-03-15', dueDate: '2026-03-15', method: 'bank_transfer' as const, invoiceId: 'INV-2026-0315-005', notes: 'Corporate billing' },
  { id: 'pay_006', memberId: 'mem_007', memberName: 'Isabella Garcia', planId: 'plan_001', planName: 'Basic', branchId: 'branch_002', amount: 29, status: 'overdue' as const, date: '2026-04-14', dueDate: '2026-04-14', method: 'credit_card' as const, invoiceId: 'INV-2026-0414-006', notes: 'Card declined' },
  { id: 'pay_007', memberId: 'mem_008', memberName: 'Ryan Patel', planId: 'plan_004', planName: 'Elite Personal', branchId: 'branch_003', amount: 199, status: 'paid' as const, date: '2026-03-22', dueDate: '2026-03-22', method: 'digital_wallet' as const, invoiceId: 'INV-2026-0322-007', notes: '' },
  { id: 'pay_008', memberId: 'mem_010', memberName: 'Ethan Nakamura', planId: 'plan_003', planName: 'Premium', branchId: 'branch_001', amount: 99, status: 'paid' as const, date: '2026-03-10', dueDate: '2026-03-10', method: 'cash' as const, invoiceId: 'INV-2026-0310-008', notes: 'Paid at front desk' },
  { id: 'pay_009', memberId: 'mem_011', memberName: 'Luna Martinez', planId: 'plan_002', planName: 'Standard', branchId: 'branch_002', amount: 59, status: 'paid' as const, date: '2026-03-01', dueDate: '2026-03-01', method: 'credit_card' as const, invoiceId: 'INV-2026-0301-009', notes: '' },
  { id: 'pay_010', memberId: 'mem_013', memberName: 'Aria Lee', planId: 'plan_005', planName: 'Corporate', branchId: 'branch_003', amount: 45, status: 'paid' as const, date: '2026-03-15', dueDate: '2026-03-15', method: 'bank_transfer' as const, invoiceId: 'INV-2026-0315-010', notes: '' },
  { id: 'pay_011', memberId: 'mem_014', memberName: 'Marcus Davis', planId: 'plan_004', planName: 'Elite Personal', branchId: 'branch_003', amount: 199, status: 'pending' as const, date: '2026-04-20', dueDate: '2026-04-20', method: 'credit_card' as const, invoiceId: 'INV-2026-0420-011', notes: '' },
  { id: 'pay_012', memberId: 'mem_015', memberName: 'Zoe Anderson', planId: 'plan_002', planName: 'Standard', branchId: 'branch_001', amount: 59, status: 'paid' as const, date: '2026-04-05', dueDate: '2026-04-05', method: 'digital_wallet' as const, invoiceId: 'INV-2026-0405-012', notes: '' },
  { id: 'pay_013', memberId: 'mem_016', memberName: 'Leo Jackson', planId: 'plan_001', planName: 'Basic', branchId: 'branch_002', amount: 29, status: 'paid' as const, date: '2026-03-28', dueDate: '2026-03-28', method: 'cash' as const, invoiceId: 'INV-2026-0328-013', notes: '' },
  { id: 'pay_014', memberId: 'mem_017', memberName: 'Chloe Taylor', planId: 'plan_003', planName: 'Premium', branchId: 'branch_001', amount: 99, status: 'paid' as const, date: '2026-03-15', dueDate: '2026-03-15', method: 'credit_card' as const, invoiceId: 'INV-2026-0315-014', notes: '' },
  { id: 'pay_015', memberId: 'mem_018', memberName: 'Noah Brown', planId: 'plan_002', planName: 'Standard', branchId: 'branch_003', amount: 59, status: 'paid' as const, date: '2026-04-08', dueDate: '2026-04-08', method: 'bank_transfer' as const, invoiceId: 'INV-2026-0408-015', notes: '' },
  { id: 'pay_016', memberId: 'mem_019', memberName: 'Lily White', planId: 'plan_001', planName: 'Basic', branchId: 'branch_001', amount: 29, status: 'refunded' as const, date: '2026-03-10', dueDate: '2026-03-10', method: 'credit_card' as const, invoiceId: 'INV-2026-0310-016', notes: 'Partial refund - billing error' },
  { id: 'pay_017', memberId: 'mem_020', memberName: 'Mason Harris', planId: 'plan_005', planName: 'Corporate', branchId: 'branch_002', amount: 45, status: 'paid' as const, date: '2026-03-01', dueDate: '2026-03-01', method: 'bank_transfer' as const, invoiceId: 'INV-2026-0301-017', notes: 'Corporate billing' },
];

// ============================================
// ANNOUNCEMENTS
// ============================================
export const announcements = [
  { id: 'ann_001', title: 'Downtown Branch Equipment Upgrade', content: 'We are excited to announce that the Downtown branch will be receiving brand new Life Fitness equipment this weekend. The gym floor will be closed Saturday 6PM through Sunday 8AM. We apologize for any inconvenience and thank you for your patience as we improve your workout experience.', author: 'Sophia Martinez', category: 'maintenance' as const, status: 'published' as const, publishedAt: '2026-04-10T09:00:00Z', pinned: true, audience: ['all'], branchIds: ['branch_001'] },
  { id: 'ann_002', title: 'Summer Transformation Challenge Registration Open', content: 'Sign up for our 8-week Summer Transformation Challenge! Open to all members at any plan level. Includes weekly check-ins, group support, and amazing prizes for top performers. Early bird pricing ends April 30th.', author: 'FitCore Team', category: 'event' as const, status: 'published' as const, publishedAt: '2026-04-08T10:00:00Z', pinned: false, audience: ['all'], branchIds: [] },
  { id: 'ann_003', title: 'New CrossFit Class Added to SoMa Schedule', content: 'We\'ve added an additional CrossFit WOD class on Wednesday evenings at 7PM, led by Marcus Thompson. This class fills up quickly, so book your spot through the app.', author: 'Aisha Johnson', category: 'class' as const, status: 'published' as const, publishedAt: '2026-04-05T14:00:00Z', pinned: false, audience: ['all'], branchIds: ['branch_003'] },
  { id: 'ann_004', title: 'New Spin Studio at Marina Branch', content: 'The Marina branch has expanded! Our brand new spin studio with 30 Stages bikes is now open. Grand opening special: all March bookings get a free post-ride smoothie at the café.', author: 'James Chen', category: 'event' as const, status: 'published' as const, publishedAt: '2026-04-01T08:00:00Z', pinned: false, audience: ['all'], branchIds: ['branch_002'] },
  { id: 'ann_005', title: 'Elite Personal Members: New Perk Added', content: 'Starting this month, Elite Personal members now get complimentary access to the Recovery Zone — including NormaTec boots, massage guns, and cold plunge — after every training session.', author: 'FitCore Team', category: 'promotion' as const, status: 'published' as const, publishedAt: '2026-04-03T11:00:00Z', pinned: false, audience: ['premium', 'elite'], branchIds: [] },
  { id: 'ann_006', title: 'Palo Alto Branch Temporary Closure Notice', content: 'The Palo Alto branch is undergoing renovations through May. Members can use any other FitCore location during this period. We will send a reopening announcement as soon as possible.', author: 'Robert Kim', category: 'maintenance' as const, status: 'published' as const, publishedAt: '2026-04-12T09:00:00Z', pinned: false, audience: ['all'], branchIds: ['branch_004'] },
  { id: 'ann_007', title: 'April Trainer Spotlight: Daniel Okafor', content: 'This month we spotlight Daniel Okafor, our boxing and MMA conditioning specialist. With 10 years of experience and a 4.9 rating, Daniel has trained over 300 members. Book a session with him through the app.', author: 'FitCore Team', category: 'trainer' as const, status: 'draft' as const, pinned: false, audience: ['all'], branchIds: [] },
  { id: 'ann_008', title: 'Upcoming Holiday Hours', content: 'Please note our modified hours for upcoming holidays: Memorial Day (May 26) — all branches open 8AM-4PM. Independence Day (July 4) — all branches closed. Plan your workouts accordingly.', author: 'FitCore Team', category: 'general' as const, status: 'scheduled' as const, scheduledFor: '2026-04-25T08:00:00Z', pinned: false, audience: ['all'], branchIds: [] },
];

// ============================================
// ATTENDANCE (last 30 days for all members)
// ============================================
const generateAttendance = () => {
  const records: any[] = [];
  let idx = 1;
  const baseDate = new Date('2026-04-15');

  members.filter(m => m.status === 'active').forEach(member => {
    for (let i = 0; i < 20; i++) {
      const date = new Date(baseDate);
      date.setDate(date.getDate() - i);

      if (Math.random() > 0.35) {
        const hour = 6 + Math.floor(Math.random() * 14);
        const checkIn = `${hour.toString().padStart(2, '0')}:${Math.random() > 0.5 ? '00' : '30'}`;
        const checkoutHour = hour + Math.floor(Math.random() * 2) + 1;
        const status = hour >= 9 ? 'late' : 'present';
        records.push({
          id: `att_${String(idx++).padStart(3, '0')}`,
          memberId: member.id,
          memberName: `${member.firstName} ${member.lastName}`,
          branchId: member.branchId,
          date: date.toISOString().split('T')[0],
          checkInTime: checkIn,
          checkOutTime: `${checkoutHour.toString().padStart(2, '0')}:${checkIn.split(':')[1]}`,
          status,
        });
      }
    }
  });

  return records.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const attendance = generateAttendance();

// ============================================
// ACTIVITY FEED
// ============================================
export const activityFeed = [
  { id: 'act_001', type: 'checkin' as const, title: 'Member Check-in', description: 'Olivia Bennett checked in at Downtown', timestamp: '2026-04-15T07:42:00Z', memberName: 'Olivia Bennett', branchName: 'FitCore Downtown', icon: 'LogIn', color: '#10b981' },
  { id: 'act_002', type: 'payment' as const, title: 'Payment Received', description: '$199 payment from Nathan Rivera (Elite Personal)', timestamp: '2026-04-15T07:30:00Z', memberName: 'Nathan Rivera', icon: 'CreditCard', color: '#3b82f6' },
  { id: 'act_003', type: 'new_member' as const, title: 'New Member', description: 'Leo Jackson joined with Basic plan at Marina', timestamp: '2026-04-15T07:15:00Z', memberName: 'Leo Jackson', branchName: 'FitCore Marina', icon: 'UserPlus', color: '#8b5cf6' },
  { id: 'act_004', type: 'class_scheduled' as const, title: 'Class Scheduled', description: 'HIIT Blast class starts in 30 min with Marcus', timestamp: '2026-04-15T07:00:00Z', trainerName: 'Marcus Thompson', icon: 'Calendar', color: '#f59e0b' },
  { id: 'act_005', type: 'checkin' as const, title: 'Member Check-in', description: 'Emma Chen checked in at Downtown', timestamp: '2026-04-15T06:55:00Z', memberName: 'Emma Chen', branchName: 'FitCore Downtown', icon: 'LogIn', color: '#10b981' },
  { id: 'act_006', type: 'renewal' as const, title: 'Membership Renewed', description: 'Sophia Williams renewed Corporate plan', timestamp: '2026-04-15T06:30:00Z', memberName: 'Sophia Williams', icon: 'RefreshCw', color: '#06b6d4' },
  { id: 'act_007', type: 'checkout' as const, title: 'Member Check-out', description: 'Ryan Patel completed session at SoMa', timestamp: '2026-04-15T06:15:00Z', memberName: 'Ryan Patel', branchName: 'FitCore SoMa', icon: 'LogOut', color: '#94a3b8' },
  { id: 'act_008', type: 'trainer_assigned' as const, title: 'Trainer Assigned', description: 'Aria Lee assigned to Maya Patel for nutrition coaching', timestamp: '2026-04-15T06:00:00Z', trainerName: 'Maya Patel', memberName: 'Aria Lee', icon: 'UserCheck', color: '#3b82f6' },
  { id: 'act_009', type: 'plan_changed' as const, title: 'Plan Upgraded', description: 'Isabella Garcia upgraded from Basic to Standard', timestamp: '2026-04-14T18:20:00Z', memberName: 'Isabella Garcia', icon: 'TrendingUp', color: '#10b981' },
  { id: 'act_010', type: 'announcement' as const, title: 'Announcement', description: 'Summer Transformation Challenge registration now open', timestamp: '2026-04-14T16:00:00Z', icon: 'Megaphone', color: '#f59e0b' },
  { id: 'act_011', type: 'payment' as const, title: 'Payment Received', description: '$59 payment from Zoe Anderson (Standard)', timestamp: '2026-04-14T15:45:00Z', memberName: 'Zoe Anderson', icon: 'CreditCard', color: '#3b82f6' },
  { id: 'act_012', type: 'checkin' as const, title: 'Member Check-in', description: 'Chloe Taylor checked in at Downtown', timestamp: '2026-04-14T14:30:00Z', memberName: 'Chloe Taylor', branchName: 'FitCore Downtown', icon: 'LogIn', color: '#10b981' },
];

// ============================================
// DASHBOARD STATS
// ============================================
export const dashboardStats = {
  totalMembers: 1247,
  activeMemberships: 1089,
  todayAttendance: 312,
  monthlyRevenue: 147150,
  expiringSoon: 42,
  trainerUtilization: 78,
  memberGrowth: 8.3,
  revenueGrowth: 12.5,
  attendanceGrowth: 5.2,
};

// ============================================
// REPORT DATA
// ============================================
export const reportData = {
  attendanceTrend: [
    { date: 'Mar 16', count: 245 }, { date: 'Mar 17', count: 198 }, { date: 'Mar 18', count: 312 },
    { date: 'Mar 19', count: 287 }, { date: 'Mar 20', count: 334 }, { date: 'Mar 21', count: 356 },
    { date: 'Mar 22', count: 289 }, { date: 'Mar 23', count: 178 }, { date: 'Mar 24', count: 267 },
    { date: 'Mar 25', count: 298 }, { date: 'Mar 26', count: 345 }, { date: 'Mar 27', count: 367 },
    { date: 'Mar 28', count: 312 }, { date: 'Mar 29', count: 245 }, { date: 'Mar 30', count: 289 },
    { date: 'Mar 31', count: 201 }, { date: 'Apr 01', count: 278 }, { date: 'Apr 02', count: 356 },
    { date: 'Apr 03', count: 323 }, { date: 'Apr 04', count: 298 }, { date: 'Apr 05', count: 267 },
    { date: 'Apr 06', count: 345 }, { date: 'Apr 07', count: 389 }, { date: 'Apr 08', count: 312 },
    { date: 'Apr 09', count: 256 }, { date: 'Apr 10', count: 334 }, { date: 'Apr 11', count: 367 },
    { date: 'Apr 12', count: 298 }, { date: 'Apr 13', count: 234 }, { date: 'Apr 14', count: 312 },
  ],
  revenueTrend: [
    { date: 'Jan', amount: 124500 }, { date: 'Feb', amount: 131200 }, { date: 'Mar', amount: 147150 },
    { date: 'Apr', amount: 152300 }, { date: 'May', amount: 148700 }, { date: 'Jun', amount: 156800 },
    { date: 'Jul', amount: 162400 }, { date: 'Aug', amount: 159200 }, { date: 'Sep', amount: 171500 },
    { date: 'Oct', amount: 178900 }, { date: 'Nov', amount: 168400 }, { date: 'Dec', amount: 182600 },
  ],
  membershipGrowth: [
    { date: 'Jan', count: 980 }, { date: 'Feb', count: 1024 }, { date: 'Mar', count: 1089 },
    { date: 'Apr', count: 1145 }, { date: 'May', count: 1198 }, { date: 'Jun', count: 1247 },
  ],
  classOccupancy: [
    { name: 'Yoga', value: 85, fill: '#8b5cf6' },
    { name: 'HIIT', value: 92, fill: '#ef4444' },
    { name: 'Spin', value: 88, fill: '#f59e0b' },
    { name: 'Strength', value: 76, fill: '#3b82f6' },
    { name: 'CrossFit', value: 95, fill: '#ef4444' },
    { name: 'Pilates', value: 72, fill: '#10b981' },
    { name: 'Zumba', value: 80, fill: '#06b6d4' },
  ],
  planDistribution: [
    { name: 'Basic', value: 312, fill: '#94a3b8' },
    { name: 'Standard', value: 524, fill: '#3b82f6' },
    { name: 'Premium', value: 186, fill: '#8b5cf6' },
    { name: 'Elite Personal', value: 48, fill: '#f59e0b' },
    { name: 'Corporate', value: 134, fill: '#10b981' },
  ],
  peakHours: [
    { hour: '6AM', count: 156 }, { hour: '7AM', count: 234 }, { hour: '8AM', count: 289 },
    { hour: '9AM', count: 198 }, { hour: '10AM', count: 145 }, { hour: '11AM', count: 123 },
    { hour: '12PM', count: 178 }, { hour: '1PM', count: 156 }, { hour: '5PM', count: 312 },
    { hour: '6PM', count: 378 }, { hour: '7PM', count: 345 }, { hour: '8PM', count: 267 },
    { hour: '9PM', count: 189 },
  ],
  branchPerformance: [
    { name: 'Downtown', members: 487, revenue: 42850 },
    { name: 'Marina', members: 312, revenue: 28400 },
    { name: 'SoMa', members: 623, revenue: 56700 },
    { name: 'Palo Alto', members: 198, revenue: 19200 },
  ],
  trainerPerformance: [
    { name: 'Marcus Thompson', members: 42, classes: 12, rating: 4.9 },
    { name: 'Elena Rodriguez', members: 38, classes: 18, rating: 4.8 },
    { name: 'Kevin Park', members: 55, classes: 8, rating: 4.7 },
    { name: 'Priya Sharma', members: 30, classes: 15, rating: 4.6 },
    { name: 'Daniel Okafor', members: 48, classes: 10, rating: 4.9 },
    { name: 'Maya Patel', members: 60, classes: 4, rating: 4.9 },
  ],
};

// ============================================
// HELPERS
// ============================================
export const getMemberById = (id: string) => members.find(m => m.id === id);
export const getPlanById = (id: string) => plans.find(p => p.id === id);
export const getTrainerById = (id: string) => trainers.find(t => t.id === id);
export const getBranchById = (id: string) => branches.find(b => b.id === id);
export const getClassById = (id: string) => classes.find(c => c.id === id);

export const getMembersByBranch = (branchId: string) => members.filter(m => m.branchId === branchId);
export const getTrainersByBranch = (branchId: string) => trainers.filter(t => t.branchId === branchId);
export const getClassesByBranch = (branchId: string) => classes.filter(c => c.branchId === branchId);
export const getPaymentsByMember = (memberId: string) => payments.filter(p => p.memberId === memberId);
export const getAttendanceByMember = (memberId: string) => attendance.filter(a => a.memberId === memberId);
export const getAttendanceByDate = (date: string) => attendance.filter(a => a.date === date);

export const getRecentMembers = (count = 5) =>
  [...members].sort((a, b) => new Date(b.joinDate).getTime() - new Date(a.joinDate).getTime()).slice(0, count);

export const getExpiringMembers = (days = 30) =>
  members.filter(m => {
    const renewal = new Date(m.renewalDate);
    const now = new Date('2026-04-15');
    const diff = (renewal.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
    return diff > 0 && diff <= days;
  });

export const getInactiveMembers = () =>
  members.filter(m => {
    const lastVisit = attendance.filter(a => a.memberId === m.id);
    if (lastVisit.length === 0) return false;
    const last = new Date(lastVisit[0]?.date || m.joinDate);
    const now = new Date('2026-04-15');
    return (now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24) > 30;
  });

export const getTodaysAttendance = () => getAttendanceByDate('2026-04-15');
export const getTodayRevenue = () =>
  payments.filter(p => p.date === '2026-04-15' && p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);

export const getRecentPayments = (count = 10) =>
  [...payments].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, count);

export const getRecentCheckins = (count = 10) =>
  getTodaysAttendance().slice(0, count);
