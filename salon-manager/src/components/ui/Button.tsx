import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'style'> {
	variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline'
	size?: 'sm' | 'md' | 'lg' | 'icon'
	loading?: boolean
	style?: React.CSSProperties
}

const variantStyles = {
	primary: 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg shadow-blue-500/20',
	secondary: 'bg-default-tertiary hover:bg-default-secondary text-default-secondary',
	ghost: 'hover:bg-default-tertiary text-default-secondary',
	danger: 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/20',
	outline: 'border border-default hover:bg-default-tertiary text-default-secondary',
}

const sizeStyles = {
	sm: 'h-8 px-3 text-xs gap-1.5',
	md: 'h-9 px-4 text-sm gap-2',
	lg: 'h-11 px-6 text-base gap-2',
	icon: 'h-9 w-9 text-sm',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
	{ className, variant = 'primary', size = 'md', loading, children, disabled, style, ...props },
	ref
) {
	return (
		<motion.button
			ref={ref}
			whileTap={{ scale: 0.97 }}
			transition={{ duration: 0.1 }}
			className={cn(
				'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-150',
				'disabled:opacity-50 disabled:cursor-not-allowed',
				variantStyles[variant],
				sizeStyles[size],
				className
			)}
			disabled={disabled || loading}
			style={style as any}
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			{...(props as any)}
		>
			{loading && (
				<svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
					<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
					<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
				</svg>
			)}
			{children}
		</motion.button>
	)
})
