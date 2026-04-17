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
			<div className="w-16 h-16 rounded-2xl bg-default-tertiary flex items-center justify-center mb-4 text-default-muted">
				{icon}
			</div>
			<h3 className="text-base font-semibold text-default-secondary mb-1">{title}</h3>
			<p className="text-sm text-default-muted max-w-xs">{description}</p>
			{action && <div className="mt-4">{action}</div>}
		</motion.div>
	)
}
