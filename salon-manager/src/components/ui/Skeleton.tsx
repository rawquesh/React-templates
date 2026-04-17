import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface SkeletonProps {
	className?: string
	rows?: number
}

export function Skeleton({ className, rows = 1 }: SkeletonProps) {
	return (
		<div className={cn('space-y-3', className)}>
			{Array.from({ length: rows }).map((_, i) => (
				<motion.div
					key={i}
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: i * 0.05 }}
					className="h-10 rounded-lg bg-default-tertiary animate-pulse"
				/>
			))}
		</div>
	)
}

export function SkeletonCard() {
	return (
		<div className="rounded-xl border border-default p-4 space-y-3">
			<div className="h-4 w-1/3 rounded bg-default-tertiary animate-pulse" />
			<div className="h-8 w-2/3 rounded bg-default-tertiary animate-pulse" />
			<div className="h-3 w-1/2 rounded bg-default-tertiary animate-pulse" />
		</div>
	)
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
	return (
		<div className="space-y-2">
			<div className="h-10 rounded-lg bg-default-tertiary animate-pulse" />
			{Array.from({ length: rows }).map((_, i) => (
				<div key={i} className="h-14 rounded-lg bg-default-tertiary animate-pulse" />
			))}
		</div>
	)
}
