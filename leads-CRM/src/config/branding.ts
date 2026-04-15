/**
 * Branding Configuration — Central place to customize the CRM for your brand.
 * Marketplace buyers can modify these values to rebrand the entire application.
 */

export const branding = {
	// App identity
	appName: "LeadsCRM",
	appTagline: "Agency Lead Management Platform",
	appVersion: "2.0.0",

	// Logo
	logoText: "LeadsCRM",
	logoIcon: null as string | null, // SVG string or null for default

	// Demo agency info (shown throughout the app)
	agency: {
		name: "Horizon Digital Agency",
		logo: null as string | null,
		email: "hello@horizondigital.co",
		phone: "+1 (415) 555-0192",
		website: "horizondigital.co",
		address: "340 Pine Street, Suite 800, San Francisco, CA 94104",
	},

	// Demo user profile
	user: {
		name: "Alexandra Chen",
		email: "alex@horizondigital.co",
		role: "Head of Growth",
		avatar: null as string | null,
		initials: "AC",
	},

	// Default theme
	defaultTheme: "theme1" as "theme1" | "theme2" | "theme3",

	// Primary brand color
	primaryColor: "#3b82f6",

	// Support / help link
	supportUrl: "https://horizondigital.co/support",
	docsUrl: "https://docs.horizondigital.co",
};

export type Branding = typeof branding;
