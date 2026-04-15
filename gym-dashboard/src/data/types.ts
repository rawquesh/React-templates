export type MemberStatus = 'active' | 'inactive' | 'paused' | 'expired';
export type PaymentStatus = 'paid' | 'pending' | 'overdue' | 'failed' | 'refunded';
export type TrainerStatus = 'available' | 'busy' | 'away';
export type ClassStatus = 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
export type AnnouncementStatus = 'published' | 'draft' | 'scheduled';
export type AttendanceStatus = 'present' | 'late' | 'absent';
export type BranchStatus = 'open' | 'closed' | 'renovating';

export interface Member {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar?: string;
  status: MemberStatus;
  planId: string;
  branchId: string;
  trainerId?: string;
  joinDate: string;
  renewalDate: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: string;
  emergencyContact: { name: string; phone: string; relation: string };
  goals: string;
  notes: string;
  attendanceRate: number;
  totalVisits: number;
  height?: string;
  weight?: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  billingCycle: 'monthly' | 'quarterly' | 'annually';
  features: string[];
  color: string;
  memberCount: number;
  description: string;
  maxClasses: number;
  maxTrainers: number;
  isPopular?: boolean;
}

export interface Trainer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar?: string;
  status: TrainerStatus;
  branchId: string;
  specializations: string[];
  experience: number;
  rating: number;
  totalMembers: number;
  classesCount: number;
  certifications: string[];
  bio: string;
  joinDate: string;
  hourlyRate: number;
}

export interface GymClass {
  id: string;
  name: string;
  category: 'yoga' | 'hiit' | 'cardio' | 'strength' | 'spinning' | 'pilates' | 'crossfit' | 'zumba';
  trainerId: string;
  branchId: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  capacity: number;
  enrolled: number;
  room: string;
  status: ClassStatus;
  color: string;
  description: string;
}

export interface Payment {
  id: string;
  memberId: string;
  memberName: string;
  planId: string;
  planName: string;
  branchId: string;
  amount: number;
  status: PaymentStatus;
  date: string;
  dueDate: string;
  method: 'credit_card' | 'cash' | 'bank_transfer' | 'digital_wallet';
  invoiceId: string;
  notes?: string;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  managerName: string;
  status: BranchStatus;
  openTime: string;
  closeTime: string;
  memberCount: number;
  trainerCount: number;
  classCount: number;
  monthlyRevenue: number;
  occupancyRate: number;
  imageUrl?: string;
  features: string[];
}

export interface Attendance {
  id: string;
  memberId: string;
  memberName: string;
  branchId: string;
  classId?: string;
  date: string;
  checkInTime: string;
  checkOutTime?: string;
  status: AttendanceStatus;
  trainerId?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  author: string;
  category: 'general' | 'maintenance' | 'event' | 'promotion' | 'trainer' | 'class';
  status: AnnouncementStatus;
  publishedAt?: string;
  scheduledFor?: string;
  audience: string[];
  pinned: boolean;
  branchIds: string[];
}

export interface ActivityItem {
  id: string;
  type: 'checkin' | 'checkout' | 'payment' | 'renewal' | 'new_member' | 'class_scheduled' | 'trainer_assigned' | 'plan_changed' | 'announcement';
  title: string;
  description: string;
  timestamp: string;
  memberName?: string;
  trainerName?: string;
  branchName?: string;
  icon: string;
  color: string;
}

export interface DashboardStats {
  totalMembers: number;
  activeMemberships: number;
  todayAttendance: number;
  monthlyRevenue: number;
  expiringSoon: number;
  trainerUtilization: number;
  memberGrowth: number;
  revenueGrowth: number;
  attendanceGrowth: number;
}

export interface ReportData {
  attendanceTrend: { date: string; count: number }[];
  revenueTrend: { date: string; amount: number }[];
  membershipGrowth: { date: string; count: number }[];
  classOccupancy: { name: string; value: number; fill: string }[];
  planDistribution: { name: string; value: number; fill: string }[];
  peakHours: { hour: string; count: number }[];
  branchPerformance: { name: string; members: number; revenue: number }[];
  trainerPerformance: { name: string; members: number; classes: number; rating: number }[];
}
