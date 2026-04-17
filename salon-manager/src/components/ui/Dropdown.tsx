import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

export function DropdownMenu({ children }: { children: React.ReactNode }) {
	return <DropdownMenuPrimitive.Root>{children}</DropdownMenuPrimitive.Root>
}

export const DropdownTrigger = DropdownMenuPrimitive.Trigger

export function DropdownContent({
	children,
	align = 'end',
	sideOffset = 8,
	className,
}: {
	children: React.ReactNode
	align?: 'start' | 'center' | 'end'
	sideOffset?: number
	className?: string
}) {
	return (
		<DropdownMenuPrimitive.Portal>
			<DropdownMenuPrimitive.Content
				asChild
				align={align}
				sideOffset={sideOffset}
			>
				<motion.div
					initial={{ opacity: 0, scale: 0.95, y: -4 }}
					animate={{ opacity: 1, scale: 1, y: 0 }}
					exit={{ opacity: 0, scale: 0.95, y: -4 }}
					transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
					className={cn(
						'z-[9999] min-w-[180px] rounded-xl border p-1 shadow-xl',
						'bg-white dark:bg-slate-900',
						'border-slate-200 dark:border-slate-700',
						className
					)}
				>
					{children}
				</motion.div>
			</DropdownMenuPrimitive.Content>
		</DropdownMenuPrimitive.Portal>
	)
}

export function DropdownItem({
	children,
	icon,
	danger,
	onSelect,
}: {
	children: React.ReactNode
	icon?: React.ReactNode
	danger?: boolean
	onSelect?: () => void
}) {
	return (
		<DropdownMenuPrimitive.Item
			onSelect={onSelect}
			className={cn(
				'flex items-center gap-2.5 px-3 py-2 text-sm rounded-lg cursor-pointer outline-none transition-colors duration-100',
				danger
					? 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40'
					: 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
			)}
		>
			{icon && <span className="w-4 h-4 flex-shrink-0">{icon}</span>}
			{children}
		</DropdownMenuPrimitive.Item>
	)
}

export function DropdownSeparator() {
	return (
		<DropdownMenuPrimitive.Separator className="my-1 h-px bg-slate-100 dark:bg-slate-800" />
	)
}
