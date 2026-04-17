export const appConfig = {
	name: 'Auralis',
	fullName: 'Auralis Care',
	tagline: 'Elegant management for modern care & beauty businesses',
	description: 'A premium salon, spa, clinic & wellness appointment management platform',
	logo: {
		text: 'A',
		icon: 'sparkle',
	},
	domainModes: [
		{ label: 'Salon & Spa', value: 'salon' },
		{ label: 'Clinic & Healthcare', value: 'clinic' },
		{ label: 'Wellness Studio', value: 'wellness' },
	],
	defaultDomainMode: 'salon',
	supports: {
		email: 'hello@auralis.care',
		url: 'https://auralis.care',
	},
	company: {
		name: 'Auralis Technologies',
		year: 2026,
	},
}

export const navItems = [
	{
		group: 'Overview',
		items: [
			{ label: 'Dashboard', icon: 'LayoutDashboard', path: '/dashboard' },
			{ label: 'Appointments', icon: 'CalendarDays', path: '/appointments', badge: 12 },
			{ label: 'Schedule', icon: 'Clock', path: '/schedule' },
		],
	},
	{
		group: 'Management',
		items: [
			{ label: 'Customers', icon: 'Users', path: '/customers' },
			{ label: 'Staff', icon: 'UserCog', path: '/staff' },
			{ label: 'Services', icon: 'Scissors', path: '/services' },
			{ label: 'Payments', icon: 'CreditCard', path: '/payments' },
		],
	},
	{
		group: 'Business',
		items: [
			{ label: 'Branches', icon: 'Building2', path: '/branches' },
			{ label: 'Reports', icon: 'BarChart3', path: '/reports' },
			{ label: 'Announcements', icon: 'Megaphone', path: '/announcements' },
		],
	},
	{
		group: 'System',
		items: [
			{ label: 'Settings', icon: 'Settings', path: '/settings' },
		],
	},
]
