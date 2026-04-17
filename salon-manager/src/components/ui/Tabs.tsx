import * as TabsPrimitive from '@radix-ui/react-tabs'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface TabItem {
	value: string
	label: string
	count?: number
}

interface TabsProps {
	items: TabItem[]
	value: string
	onChange: (value: string) => void
	children: React.ReactNode
}

export function Tabs({ items, value, onChange, children }: TabsProps) {
	return (
		<TabsPrimitive.Root value={value} onValueChange={onChange}>
			<TabsPrimitive.List className="flex items-center gap-1 p-1 rounded-xl bg-default-tertiary border border-default-subtle w-fit">
				{items.map(item => (
					<TabsPrimitive.Trigger
						key={item.value}
						value={item.value}
						className={cn(
							'relative flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-150',
							'text-default-muted',
							'hover:text-default-secondary',
							'data-[state=active]:text-default-primary',
							'data-[state=active]:bg-surface',
							'data-[state=active]:shadow-sm'
						)}
					>
						{item.label}
						{item.count !== undefined && (
							<span className="text-[10px] px-1.5 py-0.5 rounded-full bg-default-secondary text-default-muted">
								{item.count}
							</span>
						)}
						{item.value === value && (
							<motion.div
								layoutId="activeTab"
								className="absolute inset-0 rounded-lg bg-surface z-0"
								transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
							/>
						)}
					</TabsPrimitive.Trigger>
				))}
			</TabsPrimitive.List>
			<div className="mt-4">{children}</div>
		</TabsPrimitive.Root>
	)
}
