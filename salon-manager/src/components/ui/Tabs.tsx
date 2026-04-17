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
			<TabsPrimitive.List className="flex items-center gap-1 p-1 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/50 dark:border-slate-700/50 w-fit">
				{items.map(item => (
					<TabsPrimitive.Trigger
						key={item.value}
						value={item.value}
						className={cn(
							'relative flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-150',
							'text-slate-500 dark:text-slate-400',
							'hover:text-slate-700 dark:hover:text-slate-200',
							'data-[state=active]:text-slate-900 dark:data-[state=active]:text-white',
							'data-[state=active]:bg-white dark:data-[state=active]:bg-slate-700',
							'data-[state=active]:shadow-sm'
						)}
					>
						{item.label}
						{item.count !== undefined && (
							<span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-200/80 dark:bg-slate-600">
								{item.count}
							</span>
						)}
						{item.value === value && (
							<motion.div
								layoutId="activeTab"
								className="absolute inset-0 rounded-lg bg-white dark:bg-slate-700 -z-0"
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
