import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ChartContainerProps {
	title: string
	subtitle?: string
	action?: React.ReactNode
	children: React.ReactNode
	className?: string
}

export function ChartContainer({ title, subtitle, action, children, className }: ChartContainerProps) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 10 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
			className={cn(
				'rounded-xl border backdrop-blur-xl overflow-hidden',
				'bg-surface',
				'border-default',
				'shadow-default-sm',
				className
			)}
		>
			<div className="flex items-center justify-between px-5 py-4 border-b border-default-subtle">
				<div>
					<h3 className="text-sm font-semibold text-default-primary">{title}</h3>
					{subtitle && <p className="text-xs text-default-muted mt-0.5">{subtitle}</p>}
				</div>
				{action}
			</div>
			<div className="p-5">{children}</div>
		</motion.div>
	)
}
