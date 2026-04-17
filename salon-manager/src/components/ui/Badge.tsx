import { cn } from '@/lib/utils'
import { getStatusColor } from '@/lib/utils'

interface BadgeProps {
	children: React.ReactNode
	variant?: 'default' | 'outline' | 'soft'
	className?: string
	status?: string
}

export function Badge({ children, variant = 'default', className, status }: BadgeProps) {
	const base = 'inline-flex items-center gap-1 rounded-full font-medium'
	const variants = {
		default: 'px-2.5 py-0.5 text-[11px]',
		outline: 'px-2.5 py-0.5 text-[11px] border',
		soft: 'px-2 py-0.5 text-[10px]',
	}
	const colorClass = status ? getStatusColor(status) : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'

	return (
		<span
			className={cn(base, variants[variant], colorClass, className)}
			data-status={status}
		>
			{children}
		</span>
	)
}
