import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface StatCardProps {
	title: string
	value: string | number
	subtitle?: string
	icon?: React.ReactNode
	trend?: { value: number; positive: boolean }
	color?: string
	className?: string
}

export function StatCard({ title, value, subtitle, icon, trend, color = '#3b82f6', className }: StatCardProps) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 10 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
			whileHover={{ y: -2 }}
			className={cn(
				'relative rounded-xl border backdrop-blur-xl overflow-hidden',
				'bg-surface',
				'border-default',
				'shadow-default-sm transition-all duration-200',
				className
			)}
		>
			<div
				className="absolute top-0 left-0 w-full h-0.5"
				style={{ background: `linear-gradient(90deg, ${color}, ${color}40)` }}
			/>
			<div className="p-5">
				<div className="flex items-start justify-between mb-3">
					<p className="text-xs font-medium text-default-muted uppercase tracking-wide">{title}</p>
					{icon && (
						<div
							className="w-9 h-9 rounded-lg flex items-center justify-center"
							style={{ backgroundColor: `${color}15`, color }}
						>
							{icon}
						</div>
					)}
				</div>
				<div className="space-y-1">
					<p className="text-2xl font-bold text-default-primary tabular-nums">{value}</p>
					{(subtitle || trend) && (
						<div className="flex items-center gap-2">
							{trend && (
								<span
									style={{
										color: trend.positive ? 'var(--color-success)' : 'var(--color-danger)',
										backgroundColor: trend.positive ? 'var(--color-success-soft)' : 'var(--color-danger-soft)',
									}}
									className="text-xs font-medium px-1.5 py-0.5 rounded-md"
								>
									{trend.positive ? '+' : ''}{trend.value}%
								</span>
							)}
							{subtitle && (
								<p className="text-xs text-default-muted">{subtitle}</p>
							)}
						</div>
					)}
				</div>
			</div>
		</motion.div>
	)
}
