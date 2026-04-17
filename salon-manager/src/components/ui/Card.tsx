import { type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
	hover?: boolean
	padding?: 'none' | 'sm' | 'md' | 'lg'
}

const paddingMap = {
	none: '',
	sm: 'p-3',
	md: 'p-4',
	lg: 'p-6',
}

export function Card({ className, hover = false, padding = 'md', children, ...props }: CardProps) {
	return (
		<motion.div
			whileHover={hover ? { y: -2 } : undefined}
			transition={{ duration: 0.2 }}
			className={cn(
				'rounded-xl border backdrop-blur-xl transition-all duration-200',
				'bg-white/90 dark:bg-slate-900/90',
				'border-slate-200/80 dark:border-slate-700/80',
				'shadow-sm',
				paddingMap[padding],
				className
			)}
			{...props}
		>
			{children}
		</motion.div>
	)
}

export function CardHeader({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
	return (
		<div className={cn('flex items-center justify-between mb-4', className)} {...props}>
			{children}
		</div>
	)
}

export function CardTitle({ className, children, ...props }: HTMLAttributes<HTMLHeadingElement>) {
	return (
		<h3 className={cn('text-sm font-semibold text-slate-900 dark:text-slate-100', className)} {...props}>
			{children}
		</h3>
	)
}
