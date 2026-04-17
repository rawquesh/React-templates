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
				'bg-white/90 dark:bg-slate-900/90',
				'border-slate-200/80 dark:border-slate-700/80',
				'shadow-sm',
				className
			)}
		>
			<div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800/60">
				<div>
					<h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
					{subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
				</div>
				{action}
			</div>
			<div className="p-5">{children}</div>
		</motion.div>
	)
}
