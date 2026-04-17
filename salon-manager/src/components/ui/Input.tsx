import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	label?: string
	error?: string
	icon?: React.ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
	{ className, label, error, icon, ...props },
	ref
) {
	return (
		<div className="flex flex-col gap-1.5">
			{label && (
				<label className="text-sm font-medium text-default-secondary">
					{label}
				</label>
			)}
			<div className="relative">
				{icon && (
					<div className="absolute left-3 top-1/2 -translate-y-1/2 text-default-muted pointer-events-none">
						{icon}
					</div>
				)}
				<input
					ref={ref}
					className={cn(
						'flex h-10 w-full rounded-lg border bg-default px-3 py-2 text-sm transition-colors duration-150',
						'border-default',
						'placeholder:text-default-muted',
						'focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500',
						'disabled:opacity-50 disabled:cursor-not-allowed',
						icon && 'pl-10',
						error && 'border-red-500 focus:ring-red-500/30 focus:border-red-500',
						className
					)}
					{...props}
				/>
			</div>
			{error && <p className="text-xs text-red-500">{error}</p>}
		</div>
	)
})
