import { cn } from '@/lib/utils'

interface AvatarProps {
	name: string
	avatar?: string
	color?: string
	size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
	className?: string
}

const sizeMap = {
	xs: 'w-6 h-6 text-[10px]',
	sm: 'w-8 h-8 text-xs',
	md: 'w-10 h-10 text-sm',
	lg: 'w-12 h-12 text-base',
	xl: 'w-16 h-16 text-lg',
}

export function Avatar({ name, avatar, color = '#3b82f6', size = 'md', className }: AvatarProps) {
	const initials = name
		.split(' ')
		.map(n => n[0])
		.join('')
		.toUpperCase()
		.slice(0, 2)

	return (
		<div
			className={cn(
				'rounded-full flex items-center justify-center font-semibold flex-shrink-0 select-none',
				sizeMap[size],
				className
			)}
			style={{ backgroundColor: `${color}20`, color }}
		>
			{avatar || initials}
		</div>
	)
}
