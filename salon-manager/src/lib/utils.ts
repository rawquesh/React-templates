import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency = 'USD'): string {
	return new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency,
		minimumFractionDigits: 0,
		maximumFractionDigits: 0,
	}).format(amount)
}

export function formatNumber(num: number): string {
	return new Intl.NumberFormat('en-US').format(num)
}

export function formatPercent(num: number): string {
	return `${num}%`
}

export function getInitials(name: string): string {
	return name
		.split(' ')
		.map(n => n[0])
		.join('')
		.toUpperCase()
		.slice(0, 2)
}

export function getStatusColor(status: string): string {
	const map: Record<string, string> = {
		active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400',
		confirmed: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400',
		pending: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400',
		'checked-in': 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-400',
		completed: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400',
		cancelled: 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400',
		'no-show': 'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-400',
		paid: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400',
		overdue: 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400',
		inactive: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
		available: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400',
		busy: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400',
		away: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
		published: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400',
		draft: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
		scheduled: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400',
		promotion: 'bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400',
		news: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-400',
		notice: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
		VIP: 'bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400',
		Regular: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400',
		New: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400',
		'Follow-up': 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400',
		Gold: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400',
		Silver: 'bg-slate-300 text-slate-700 dark:bg-slate-600 dark:text-slate-200',
		Platinum: 'bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400',
		Bronze: 'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-400',
	}
	return map[status] || 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
}

export function capitalize(str: string): string {
	return str.charAt(0).toUpperCase() + str.slice(1)
}
