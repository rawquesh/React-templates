import {addDays, subDays, format} from 'date-fns'

const now = new Date()

// --- Branches ---
export const branches = [
	{ id: 'b1', name: 'Downtown Studio', address: '124 Market St, San Francisco, CA', manager: 'Sophia Martinez', phone: '(415) 555-0142', email: 'downtown@auralis.care', staffCount: 8, capacity: 12, status: 'active', color: '#3b82f6' },
	{ id: 'b2', name: 'North Clinic', address: '892 Pine Ave, San Francisco, CA', manager: 'James Chen', phone: '(415) 555-0198', email: 'north@auralis.care', staffCount: 6, capacity: 10, status: 'active', color: '#10b981' },
	{ id: 'b3', name: 'Premium Care Center', address: '2100 Ocean Blvd, San Francisco, CA', manager: 'Emily Roberts', phone: '(415) 555-0231', email: 'premium@auralis.care', staffCount: 12, capacity: 18, status: 'active', color: '#8b5cf6' },
	{ id: 'b4', name: 'City Wellness Hub', address: '55 Geary St, San Francisco, CA', manager: 'Michael Park', phone: '(415) 555-0277', email: 'citywellness@auralis.care', staffCount: 5, capacity: 8, status: 'active', color: '#f59e0b' },
]

// --- Staff ---
export const staff = [
	{ id: 's1', name: 'Sophia Martinez', email: 'sophia@auralis.care', phone: '(415) 555-2001', role: 'Senior Stylist', branch: 'b1', avatar: 'SM', avatarColor: '#3b82f6', specialty: ['Haircut', 'Coloring', 'Styling'], rating: 4.9, reviews: 312, status: 'available', joined: '2021-03-15', appointmentsToday: 6, revenue: 12400 },
	{ id: 's2', name: 'James Chen', email: 'james@auralis.care', phone: '(415) 555-2002', role: 'Skin Therapist', branch: 'b2', avatar: 'JC', avatarColor: '#10b981', specialty: ['Facial Therapy', 'Skin Consultation', 'Laser Session'], rating: 4.8, reviews: 198, status: 'available', joined: '2022-01-10', appointmentsToday: 5, revenue: 9800 },
	{ id: 's3', name: 'Emily Roberts', email: 'emily@auralis.care', phone: '(415) 555-2003', role: 'Medical Aesthetician', branch: 'b3', avatar: 'ER', avatarColor: '#8b5cf6', specialty: ['Botox Follow-up', 'Dermal Fillers', 'Skin Consultation'], rating: 4.9, reviews: 267, status: 'busy', joined: '2020-07-22', appointmentsToday: 8, revenue: 18700 },
	{ id: 's4', name: 'Michael Park', email: 'michael@auralis.care', phone: '(415) 555-2004', role: 'Wellness Therapist', branch: 'b4', avatar: 'MP', avatarColor: '#f59e0b', specialty: ['Hair Spa', 'Routine Checkup', 'Massage'], rating: 4.7, reviews: 145, status: 'available', joined: '2022-09-01', appointmentsToday: 4, revenue: 7200 },
	{ id: 's5', name: 'Olivia Taylor', email: 'olivia@auralis.care', phone: '(415) 555-2005', role: 'Receptionist', branch: 'b1', avatar: 'OT', avatarColor: '#ef4444', specialty: [], rating: 4.6, reviews: 42, status: 'available', joined: '2023-02-14', appointmentsToday: 0, revenue: 0 },
	{ id: 's6', name: 'Daniel Kim', email: 'daniel@auralis.care', phone: '(415) 555-2006', role: 'Dental Hygienist', branch: 'b3', avatar: 'DK', avatarColor: '#06b6d4', specialty: ['Dental Cleaning', 'Routine Checkup'], rating: 4.8, reviews: 189, status: 'away', joined: '2021-11-30', appointmentsToday: 7, revenue: 14200 },
	{ id: 's7', name: 'Rachel Green', email: 'rachel@auralis.care', phone: '(415) 555-2007', role: 'Hair Stylist', branch: 'b2', avatar: 'RG', avatarColor: '#f97316', specialty: ['Haircut', 'Styling', 'Hair Spa'], rating: 4.7, reviews: 156, status: 'available', joined: '2022-05-18', appointmentsToday: 5, revenue: 8900 },
	{ id: 's8', name: 'Lucas Wright', email: 'lucas@auralis.care', phone: '(415) 555-2008', role: 'Hairdresser', branch: 'b2', avatar: 'LW', avatarColor: '#a78bfa', specialty: ['Haircut', 'Coloring'], rating: 4.6, reviews: 98, status: 'available', joined: '2022-03-14', appointmentsToday: 3, revenue: 5800 },

	{ id: 's9', name: 'Ava Thompson', email: 'ava@auralis.care', phone: '(415) 555-2009', role: 'Spa Therapist', branch: 'b1', avatar: 'AT', avatarColor: '#ec4899', specialty: ['Massage', 'Facial Therapy', 'Body Treatment'], rating: 4.8, reviews: 221, status: 'available', joined: '2021-08-05', appointmentsToday: 4, revenue: 9600 },
	{ id: 's10', name: 'Noah Davis', email: 'noah@auralis.care', phone: '(415) 555-2010', role: 'Laser Technician', branch: 'b3', avatar: 'ND', avatarColor: '#14b8a6', specialty: ['Laser Session', 'Skin Consultation'], rating: 4.9, reviews: 134, status: 'busy', joined: '2023-01-20', appointmentsToday: 6, revenue: 11200 },
]

// --- Services ---
export const services = [
	{ id: 'sv1', name: 'Classic Haircut', category: 'Hair', duration: 45, price: 65, popularity: 95, branch: 'b1', staff: ['s1', 's7', 's8'], status: 'active', description: 'Precision cut tailored to your face shape and style preferences.', color: '#3b82f6' },
	{ id: 'sv2', name: 'Hair Coloring', category: 'Hair', duration: 120, price: 180, popularity: 78, branch: 'b1', staff: ['s1', 's7'], status: 'active', description: 'Full color, highlights, balayage, and custom color treatments.', color: '#8b5cf6' },
	{ id: 'sv3', name: 'Deep Facial Therapy', category: 'Skin', duration: 60, price: 120, popularity: 88, branch: 'b2', staff: ['s2', 's9'], status: 'active', description: 'Intensive cleansing, exfoliation, and hydration for radiant skin.', color: '#10b981' },
	{ id: 'sv4', name: 'Skin Consultation', category: 'Skin', duration: 30, price: 75, popularity: 65, branch: 'b2', staff: ['s2', 's3', 's10'], status: 'active', description: 'Expert skin analysis with personalized treatment recommendations.', color: '#06b6d4' },
	{ id: 'sv5', name: 'Dental Cleaning', category: 'Dental', duration: 60, price: 150, popularity: 82, branch: 'b3', staff: ['s6'], status: 'active', description: 'Professional cleaning and polishing for optimal oral health.', color: '#f59e0b' },
	{ id: 'sv6', name: 'Botox Consultation', category: 'Medical', duration: 45, price: 200, popularity: 72, branch: 'b3', staff: ['s3'], status: 'active', description: 'Comprehensive consultation and follow-up for Botox treatments.', color: '#ef4444' },
	{ id: 'sv7', name: 'Hair Spa Treatment', category: 'Hair', duration: 90, price: 95, popularity: 85, branch: 'b4', staff: ['s4', 's7'], status: 'active', description: 'Revitalizing treatment for damaged or dry hair with deep conditioning.', color: '#f97316' },
	{ id: 'sv8', name: 'Laser Session', category: 'Advanced', duration: 45, price: 250, popularity: 70, branch: 'b3', staff: ['s10'], status: 'active', description: 'State-of-the-art laser treatment for skin rejuvenation and hair removal.', color: '#ec4899' },
	{ id: 'sv9', name: 'Routine Health Checkup', category: 'Medical', duration: 30, price: 85, popularity: 60, branch: 'b3', staff: ['s3', 's6'], status: 'active', description: 'General wellness assessment and health screening.', color: '#14b8a6' },
	{ id: 'sv10', name: 'Massage Therapy', category: 'Wellness', duration: 60, price: 110, popularity: 92, branch: 'b4', staff: ['s4', 's9'], status: 'active', description: 'Swedish and deep tissue massage for relaxation and muscle relief.', color: '#84cc16' },
	{ id: 'sv11', name: 'Hair Styling', category: 'Hair', duration: 60, price: 80, popularity: 90, branch: 'b1', staff: ['s1', 's7', 's8'], status: 'active', description: 'Professional blow-dry and styling for any occasion.', color: '#a78bfa' },
	{ id: 'sv12', name: 'Body Treatment', category: 'Spa', duration: 75, price: 130, popularity: 75, branch: 'b4', staff: ['s9'], status: 'active', description: 'Full body scrub and wrap for silky, glowing skin.', color: '#fb923c' },
]

// --- Customers ---
export const customers = [
	{ id: 'c1', name: 'Charlotte Wilson', email: 'charlotte.wilson@email.com', phone: '(415) 555-3001', branch: 'b1', tags: ['VIP', 'Regular'], visits: 24, totalSpend: 3200, lastVisit: format(subDays(now, 3), 'yyyy-MM-dd'), status: 'active', notes: 'Prefers natural products. Allergic to certain hair dyes.', avatar: 'CW', avatarColor: '#3b82f6', membership: 'Gold', dob: '1988-05-12' },
	{ id: 'c2', name: 'Liam Anderson', email: 'liam.anderson@email.com', phone: '(415) 555-3002', branch: 'b2', tags: ['Regular'], visits: 12, totalSpend: 1440, lastVisit: format(subDays(now, 7), 'yyyy-MM-dd'), status: 'active', notes: 'Sensitive skin — always patch test.', avatar: 'LA', avatarColor: '#10b981', membership: 'Silver', dob: '1992-09-23' },
	{ id: 'c3', name: 'Mia Johnson', email: 'mia.johnson@email.com', phone: '(415) 555-3003', branch: 'b3', tags: ['VIP', 'Follow-up'], visits: 31, totalSpend: 8900, lastVisit: format(subDays(now, 1), 'yyyy-MM-dd'), status: 'active', notes: 'Regular Botox client. Monthly schedule preferred.', avatar: 'MJ', avatarColor: '#8b5cf6', membership: 'Platinum', dob: '1985-03-08' },
	{ id: 'c4', name: 'Ethan Brown', email: 'ethan.brown@email.com', phone: '(415) 555-3004', branch: 'b1', tags: ['New'], visits: 2, totalSpend: 130, lastVisit: format(subDays(now, 14), 'yyyy-MM-dd'), status: 'active', notes: '', avatar: 'EB', avatarColor: '#f59e0b', membership: 'Bronze', dob: '1995-11-30' },
	{ id: 'c5', name: 'Isabella Garcia', email: 'isabella.g@email.com', phone: '(415) 555-3005', branch: 'b4', tags: ['Regular'], visits: 18, totalSpend: 2100, lastVisit: format(subDays(now, 5), 'yyyy-MM-dd'), status: 'active', notes: 'Prefers afternoon appointments.', avatar: 'IG', avatarColor: '#ef4444', membership: 'Silver', dob: '1990-07-14' },
	{ id: 'c6', name: 'Benjamin Lee', email: 'ben.lee@email.com', phone: '(415) 555-3006', branch: 'b3', tags: ['VIP'], visits: 45, totalSpend: 12500, lastVisit: format(subDays(now, 2), 'yyyy-MM-dd'), status: 'active', notes: 'Premium client — always offer refreshments.', avatar: 'BL', avatarColor: '#06b6d4', membership: 'Platinum', dob: '1983-01-25' },
	{ id: 'c7', name: 'Amelia Martinez', email: 'amelia.m@email.com', phone: '(415) 555-3007', branch: 'b2', tags: ['New', 'Follow-up'], visits: 1, totalSpend: 0, lastVisit: format(subDays(now, 0), 'yyyy-MM-dd'), status: 'pending', notes: 'Referred by Charlotte Wilson.', avatar: 'AM', avatarColor: '#f97316', membership: 'Bronze', dob: '1998-06-17' },
	{ id: 'c8', name: 'Henry Davis', email: 'henry.d@email.com', phone: '(415) 555-3008', branch: 'b1', tags: ['Regular'], visits: 8, totalSpend: 520, lastVisit: format(subDays(now, 21), 'yyyy-MM-dd'), status: 'inactive', notes: 'Moved closer to North Clinic. Try re-engagement offer.', avatar: 'HD', avatarColor: '#ec4899', membership: 'Bronze', dob: '1987-12-03' },
	{ id: 'c9', name: 'Evelyn Miller', email: 'evelyn.m@email.com', phone: '(415) 555-3009', branch: 'b4', tags: ['VIP', 'Regular'], visits: 52, totalSpend: 7600, lastVisit: format(subDays(now, 4), 'yyyy-MM-dd'), status: 'active', notes: 'Anniversary special — book for 6 month reminder.', avatar: 'EM', avatarColor: '#14b8a6', membership: 'Platinum', dob: '1991-08-22' },
	{ id: 'c10', name: 'Alexander White', email: 'alex.white@email.com', phone: '(415) 555-3010', branch: 'b3', tags: ['Regular'], visits: 15, totalSpend: 2250, lastVisit: format(subDays(now, 10), 'yyyy-MM-dd'), status: 'active', notes: '', avatar: 'AW', avatarColor: '#a78bfa', membership: 'Silver', dob: '1986-04-18' },
]

// --- Appointments ---
const appointmentStatuses = ['confirmed', 'pending', 'checked-in', 'completed', 'cancelled', 'no-show'] as const
type AppointmentStatus = typeof appointmentStatuses[number]

function makeAppt(id: string, customerId: string, staffId: string, serviceId: string, branchId: string, date: Date, hour: number, minute: number, status: AppointmentStatus, price: number) {
	const customer = customers.find(c => c.id === customerId)!
	const service = services.find(s => s.id === serviceId)!
	const staffMember = staff.find(s => s.id === staffId)!
	const startTime = new Date(date)
	startTime.setHours(hour, minute, 0, 0)
	const endTime = new Date(startTime)
	endTime.setMinutes(endTime.getMinutes() + service.duration)
	return {
		id, customerId, staffId, serviceId, branchId, date: format(date, 'yyyy-MM-dd'), startTime: format(startTime, 'HH:mm'), endTime: format(endTime, 'HH:mm'), status, price,
		customerName: customer.name, customerAvatar: customer.avatar, customerAvatarColor: customer.avatarColor,
		serviceName: service.name, serviceColor: service.color,
		staffName: staffMember.name, staffAvatar: staffMember.avatar, staffAvatarColor: staffMember.avatarColor,
		branchName: branches.find(b => b.id === branchId)!.name,
		notes: '',
	}
}

export const appointments: Array<ReturnType<typeof makeAppt>> = [
	makeAppt('a1', 'c1', 's1', 'sv2', 'b1', now, 9, 0, 'completed', 180),
	makeAppt('a2', 'c2', 's2', 'sv3', 'b2', now, 9, 30, 'checked-in', 120),
	makeAppt('a3', 'c3', 's3', 'sv6', 'b3', now, 10, 0, 'confirmed', 200),
	makeAppt('a4', 'c4', 's7', 'sv1', 'b1', now, 10, 30, 'confirmed', 65),
	makeAppt('a5', 'c5', 's4', 'sv10', 'b4', now, 11, 0, 'completed', 110),
	makeAppt('a6', 'c6', 's6', 'sv5', 'b3', now, 11, 30, 'confirmed', 150),
	makeAppt('a7', 'c7', 's9', 'sv12', 'b4', now, 12, 0, 'pending', 130),
	makeAppt('a8', 'c1', 's1', 'sv11', 'b1', now, 13, 0, 'confirmed', 80),
	makeAppt('a9', 'c9', 's4', 'sv7', 'b4', now, 13, 30, 'confirmed', 95),
	makeAppt('a10', 'c10', 's10', 'sv8', 'b3', now, 14, 0, 'confirmed', 250),
	makeAppt('a11', 'c3', 's3', 'sv4', 'b3', now, 14, 30, 'pending', 75),
	makeAppt('a12', 'c2', 's2', 'sv3', 'b2', now, 15, 0, 'confirmed', 120),
	makeAppt('a13', 'c5', 's9', 'sv12', 'b4', now, 15, 30, 'confirmed', 130),
	makeAppt('a14', 'c4', 's7', 'sv11', 'b1', now, 16, 0, 'confirmed', 80),
	makeAppt('a15', 'c6', 's6', 'sv9', 'b3', now, 16, 30, 'pending', 85),
	makeAppt('a16', 'c9', 's9', 'sv10', 'b4', now, 17, 0, 'confirmed', 110),
	makeAppt('a17', 'c1', 's1', 'sv1', 'b1', subDays(now, 1), 9, 0, 'completed', 65),
	makeAppt('a18', 'c3', 's3', 'sv6', 'b3', subDays(now, 1), 10, 0, 'completed', 200),
	makeAppt('a19', 'c6', 's6', 'sv5', 'b3', subDays(now, 1), 11, 0, 'completed', 150),
	makeAppt('a20', 'c2', 's2', 'sv4', 'b2', subDays(now, 1), 14, 0, 'no-show', 75),
	makeAppt('a21', 'c5', 's4', 'sv10', 'b4', subDays(now, 2), 10, 0, 'cancelled', 110),
	makeAppt('a22', 'c9', 's4', 'sv7', 'b4', subDays(now, 2), 13, 0, 'completed', 95),
	makeAppt('a23', 'c1', 's1', 'sv2', 'b1', subDays(now, 3), 9, 0, 'completed', 180),
	makeAppt('a24', 'c10', 's10', 'sv8', 'b3', subDays(now, 3), 11, 0, 'completed', 250),
	makeAppt('a25', 'c4', 's7', 'sv11', 'b1', subDays(now, 3), 14, 0, 'cancelled', 80),
	makeAppt('a26', 'c7', 's9', 'sv10', 'b4', addDays(now, 1), 10, 0, 'confirmed', 110),
	makeAppt('a27', 'c1', 's1', 'sv1', 'b1', addDays(now, 1), 11, 0, 'pending', 65),
	makeAppt('a28', 'c3', 's3', 'sv6', 'b3', addDays(now, 1), 14, 0, 'confirmed', 200),
	makeAppt('a29', 'c5', 's4', 'sv10', 'b4', addDays(now, 2), 9, 30, 'confirmed', 110),
	makeAppt('a30', 'c6', 's6', 'sv5', 'b3', addDays(now, 2), 13, 0, 'pending', 150),
]

// --- Payments ---
export const payments = [
	{ id: 'p1', appointmentId: 'a1', customerId: 'c1', customerName: 'Charlotte Wilson', amount: 180, method: 'card', status: 'paid', date: format(now, 'yyyy-MM-dd'), time: '09:45', branch: 'Downtown Studio', invoice: 'INV-2026-001' },
	{ id: 'p2', appointmentId: 'a2', customerId: 'c2', customerName: 'Liam Anderson', amount: 120, method: 'card', status: 'paid', date: format(now, 'yyyy-MM-dd'), time: '10:15', branch: 'North Clinic', invoice: 'INV-2026-002' },
	{ id: 'p3', appointmentId: 'a5', customerId: 'c5', customerName: 'Isabella Garcia', amount: 110, method: 'cash', status: 'paid', date: format(now, 'yyyy-MM-dd'), time: '12:30', branch: 'City Wellness Hub', invoice: 'INV-2026-003' },
	{ id: 'p4', appointmentId: 'a17', customerId: 'c1', customerName: 'Charlotte Wilson', amount: 65, method: 'card', status: 'paid', date: format(subDays(now, 1), 'yyyy-MM-dd'), time: '10:20', branch: 'Downtown Studio', invoice: 'INV-2026-004' },
	{ id: 'p5', appointmentId: 'a18', customerId: 'c3', customerName: 'Mia Johnson', amount: 200, method: 'card', status: 'paid', date: format(subDays(now, 1), 'yyyy-MM-dd'), time: '11:45', branch: 'Premium Care Center', invoice: 'INV-2026-005' },
	{ id: 'p6', appointmentId: 'a19', customerId: 'c6', customerName: 'Benjamin Lee', amount: 150, method: 'card', status: 'paid', date: format(subDays(now, 1), 'yyyy-MM-dd'), time: '12:30', branch: 'Premium Care Center', invoice: 'INV-2026-006' },
	{ id: 'p7', appointmentId: 'a22', customerId: 'c9', customerName: 'Evelyn Miller', amount: 95, method: 'card', status: 'paid', date: format(subDays(now, 2), 'yyyy-MM-dd'), time: '14:20', branch: 'City Wellness Hub', invoice: 'INV-2026-007' },
	{ id: 'p8', appointmentId: 'a23', customerId: 'c1', customerName: 'Charlotte Wilson', amount: 180, method: 'card', status: 'paid', date: format(subDays(now, 3), 'yyyy-MM-dd'), time: '10:05', branch: 'Downtown Studio', invoice: 'INV-2026-008' },
	{ id: 'p9', appointmentId: 'a24', customerId: 'c10', customerName: 'Alexander White', amount: 250, method: 'card', status: 'paid', date: format(subDays(now, 3), 'yyyy-MM-dd'), time: '12:15', branch: 'Premium Care Center', invoice: 'INV-2026-009' },
	{ id: 'p10', appointmentId: 'a7', customerId: 'c7', customerName: 'Amelia Martinez', amount: 130, method: 'card', status: 'pending', date: format(now, 'yyyy-MM-dd'), time: '13:00', branch: 'City Wellness Hub', invoice: 'INV-2026-010' },
	{ id: 'p11', appointmentId: 'a11', customerId: 'c3', customerName: 'Mia Johnson', amount: 75, method: 'card', status: 'pending', date: format(now, 'yyyy-MM-dd'), time: '15:00', branch: 'Premium Care Center', invoice: 'INV-2026-011' },
	{ id: 'p12', appointmentId: 'a15', customerId: 'c6', customerName: 'Benjamin Lee', amount: 85, method: 'card', status: 'overdue', date: format(subDays(now, 7), 'yyyy-MM-dd'), time: '17:00', branch: 'Premium Care Center', invoice: 'INV-2025-089' },
]

// --- Announcements ---
export const announcements = [
	{ id: 'an1', title: 'Summer Glow Package — 20% Off All Facials', content: 'Book any facial treatment this month and receive 20% off your next visit. Valid through June 30th, 2026.', category: 'promotion', status: 'published', audience: ['all'], pinned: true, author: 'Sophia Martinez', createdAt: format(subDays(now, 2), 'yyyy-MM-dd'), scheduleAt: null },
	{ id: 'an2', title: 'New Botox Specialist — Dr. Emily Roberts', content: 'We are thrilled to welcome Dr. Emily Roberts to our Premium Care Center team. Book your consultation today.', category: 'news', status: 'published', audience: ['all'], pinned: false, author: 'Admin', createdAt: format(subDays(now, 5), 'yyyy-MM-dd'), scheduleAt: null },
	{ id: 'an3', title: 'Holiday Schedule — July 4th', content: 'All branches will operate on a reduced schedule on July 4th. Downtown Studio: 9am–2pm. North Clinic: Closed.', category: 'notice', status: 'published', audience: ['all'], pinned: false, author: 'Admin', createdAt: format(subDays(now, 10), 'yyyy-MM-dd'), scheduleAt: null },
	{ id: 'an4', title: 'VIP Loyalty Program Updates', content: 'Platinum members now enjoy priority booking and exclusive monthly perks. Check your account for new benefits.', category: 'promotion', status: 'draft', audience: ['VIP'], pinned: false, author: 'Sophia Martinez', createdAt: format(subDays(now, 1), 'yyyy-MM-dd'), scheduleAt: format(addDays(now, 2), 'yyyy-MM-dd') },
	{ id: 'an5', title: 'Staff Training Day — August 5th', content: 'City Wellness Hub will be closed for all-staff training on August 5th. Apologies for any inconvenience.', category: 'notice', status: 'scheduled', audience: ['staff'], pinned: false, author: 'Admin', createdAt: format(now, 'yyyy-MM-dd'), scheduleAt: format(addDays(now, 5), 'yyyy-MM-dd') },
]

// --- Activity Feed ---
export const activityFeed = [
	{ id: 'act1', type: 'booking', message: 'Amelia Martinez booked Hair Spa Treatment for tomorrow', time: '2 min ago', icon: 'CalendarPlus', color: '#3b82f6' },
	{ id: 'act2', type: 'payment', message: 'Payment of $180 received from Charlotte Wilson', time: '15 min ago', icon: 'DollarSign', color: '#10b981' },
	{ id: 'act3', type: 'checkin', message: 'Liam Anderson checked in at North Clinic', time: '28 min ago', icon: 'UserCheck', color: '#06b6d4' },
	{ id: 'act4', type: 'cancelled', message: 'Appointment cancelled by Ethan Brown', time: '1 hour ago', icon: 'XCircle', color: '#ef4444' },
	{ id: 'act5', type: 'review', message: 'New 5-star review from Evelyn Miller', time: '2 hours ago', icon: 'Star', color: '#f59e0b' },
	{ id: 'act6', type: 'booking', message: 'Benjamin Lee booked Dental Cleaning for Friday', time: '3 hours ago', icon: 'CalendarPlus', color: '#3b82f6' },
	{ id: 'act7', type: 'payment', message: 'Payment of $250 received from Alexander White', time: '4 hours ago', icon: 'DollarSign', color: '#10b981' },
	{ id: 'act8', type: 'no-show', message: 'Liam Anderson marked as no-show', time: '5 hours ago', icon: 'AlertTriangle', color: '#f97316' },
	{ id: 'act9', type: 'review', message: 'New 4-star review from Liam Anderson', time: '6 hours ago', icon: 'Star', color: '#f59e0b' },
	{ id: 'act10', type: 'booking', message: 'Mia Johnson booked Botox Consultation', time: '7 hours ago', icon: 'CalendarPlus', color: '#3b82f6' },
]

// --- Reports ---
const branchStats = [
	{ revenue: 28500, bookings: 124, utilization: 87 },
	{ revenue: 19200, bookings: 88, utilization: 72 },
	{ revenue: 42600, bookings: 196, utilization: 94 },
	{ revenue: 16800, bookings: 76, utilization: 68 },
]

export const reportData = {
	bookingsTrend: [
		{ month: 'Jan', bookings: 420, revenue: 52000 },
		{ month: 'Feb', bookings: 480, revenue: 58000 },
		{ month: 'Mar', bookings: 510, revenue: 63000 },
		{ month: 'Apr', bookings: 540, revenue: 67000 },
		{ month: 'May', bookings: 580, revenue: 72000 },
		{ month: 'Jun', bookings: 560, revenue: 69000 },
	],
	serviceMix: [
		{ name: 'Hair Services', value: 35, color: '#3b82f6' },
		{ name: 'Skin Care', value: 25, color: '#10b981' },
		{ name: 'Dental', value: 15, color: '#f59e0b' },
		{ name: 'Medical', value: 12, color: '#8b5cf6' },
		{ name: 'Wellness', value: 8, color: '#06b6d4' },
		{ name: 'Other', value: 5, color: '#f97316' },
	],
	staffPerformance: [
		{ name: 'Emily Roberts', revenue: 18700, appointments: 34, rating: 4.9 },
		{ name: 'Sophia Martinez', revenue: 12400, appointments: 28, rating: 4.9 },
		{ name: 'Noah Davis', revenue: 11200, appointments: 22, rating: 4.9 },
		{ name: 'James Chen', revenue: 9800, appointments: 21, rating: 4.8 },
		{ name: 'Ava Thompson', revenue: 9600, appointments: 19, rating: 4.8 },
		{ name: 'Rachel Green', revenue: 8900, appointments: 18, rating: 4.7 },
	],
	branchPerformance: branches.map((b, i) => ({
		name: b.name,
		revenue: branchStats[i]?.revenue ?? 0,
		bookings: branchStats[i]?.bookings ?? 0,
		utilization: branchStats[i]?.utilization ?? 0,
	})),
	dailyBookings: Array.from({ length: 14 }, (_, i) => ({
		date: format(subDays(now, 13 - i), 'MMM dd'),
		bookings: Math.floor(Math.random() * 30) + 15,
		revenue: Math.floor(Math.random() * 4000) + 1500,
	})),
}

// --- KPI Summary ---
export const kpiSummary = {
	todayAppointments: appointments.filter(a => a.date === format(now, 'yyyy-MM-dd')).length,
	todayRevenue: payments.filter(p => p.date === format(now, 'yyyy-MM-dd') && p.status === 'paid').reduce((sum, p) => sum + p.amount, 0),
	totalCustomers: customers.length,
	activeStaff: staff.filter(s => s.status === 'available').length,
	pendingConfirmations: appointments.filter(a => a.status === 'pending').length,
	cancellations: appointments.filter(a => a.status === 'cancelled' || a.status === 'no-show').length,
	occupancyRate: 78,
	avgRating: 4.8,
}

// --- Schedule data ---
export const scheduleSlots = Array.from({ length: 12 }, (_, hour) => {
	const h = hour + 8
	return {
		hour: `${h.toString().padStart(2, '0')}:00`,
		appointments: appointments.filter(a => {
			const apptHour = parseInt(a.startTime.split(':')[0] ?? '0')
			return apptHour === h
		}),
	}
})
