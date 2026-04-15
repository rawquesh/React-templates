/**
 * Theme Configuration — Define tokens used across the application.
 * These values are used by components to read current theme colors.
 */

export const themes = {
	theme1: {
		id: "theme1",
		name: "Light",
		description: "Clean soft light CRM look",
		icon: "Sun",
	},
	theme2: {
		id: "theme2",
		name: "Professional",
		description: "Dark sidebar with light content area",
		icon: "Monitor",
	},
	theme3: {
		id: "theme3",
		name: "Dark",
		description: "Premium full dark theme",
		icon: "Moon",
	},
} as const;

export type ThemeId = keyof typeof themes;

export const sidebarNavItems = [
	{
		section: "Main",
		items: [
			{ label: "Dashboard", path: "/dashboard", icon: "LayoutDashboard" },
			{ label: "Leads", path: "/leads", icon: "Users" },
			{ label: "Pipeline", path: "/pipeline", icon: "Kanban" },
			{ label: "Contacts", path: "/contacts", icon: "Contact" },
			{ label: "Companies", path: "/companies", icon: "Building2" },
		],
	},
	{
		section: "Activity",
		items: [
			{ label: "Activities", path: "/activities", icon: "Activity" },
			{ label: "Tasks", path: "/tasks", icon: "CheckSquare" },
			{ label: "Meetings", path: "/meetings", icon: "CalendarDays" },
		],
	},
	{
		section: "Insights",
		items: [
			{ label: "Reports", path: "/reports", icon: "BarChart3" },
			{ label: "Team", path: "/team", icon: "UsersRound" },
		],
	},
	{
		section: "System",
		items: [
			{ label: "Settings", path: "/settings", icon: "Settings" },
		],
	},
];

export const leadStatuses = [
	{ value: "new", label: "New", color: "info" },
	{ value: "contacted", label: "Contacted", color: "primary" },
	{ value: "qualified", label: "Qualified", color: "warning" },
	{ value: "proposal", label: "Proposal Sent", color: "purple" },
	{ value: "negotiation", label: "Negotiation", color: "orange" },
	{ value: "won", label: "Won", color: "success" },
	{ value: "lost", label: "Lost", color: "danger" },
] as const;

export const dealStages = [
	{ value: "new", label: "New", color: "info" },
	{ value: "contacted", label: "Contacted", color: "primary" },
	{ value: "qualified", label: "Qualified", color: "warning" },
	{ value: "proposal", label: "Proposal Sent", color: "purple" },
	{ value: "negotiation", label: "Negotiation", color: "orange" },
	{ value: "won", label: "Won", color: "success" },
	{ value: "lost", label: "Lost", color: "danger" },
] as const;

export const leadSources = [
	"Website",
	"Referral",
	"LinkedIn",
	"Google Ads",
	"Cold Outreach",
	"Trade Show",
	"Partner",
	"Content Marketing",
	"Email Campaign",
	"Direct Call",
] as const;

export const taskPriorities = [
	{ value: "low", label: "Low", color: "muted" },
	{ value: "medium", label: "Medium", color: "info" },
	{ value: "high", label: "High", color: "warning" },
	{ value: "urgent", label: "Urgent", color: "danger" },
] as const;

export const industries = [
	"SaaS / Technology",
	"Healthcare",
	"Financial Services",
	"Manufacturing",
	"Retail & E-commerce",
	"Real Estate",
	"Media & Entertainment",
	"Education",
	"Professional Services",
	"Marketing & Advertising",
	"Legal Services",
	"Construction",
] as const;
