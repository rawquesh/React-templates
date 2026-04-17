import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
	icon: React.ReactNode
	title: string
	description: string
	action?: React.ReactNode
	className?: string
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 8 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3 }}
			className={cn('flex flex-col items-center justify-center py-16 px-4 text-center', className)}
		>
			<div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800/80 flex items-center justify-center mb-4 text-slate-400 dark:text-slate-500">
				{icon}
			</div>
			<h3 className="text-base font-semibold text-slate-700 dark:text-slate-200 mb-1">{title}</h3>
			<p className="text-sm text-slate-400 dark:text-slate-500 max-w-xs">{description}</p>
			{action && <div className="mt-4">{action}</div>}
		</motion.div>
	)
}
