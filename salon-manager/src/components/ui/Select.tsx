import * as SelectPrimitive from '@radix-ui/react-select'
import { ChevronDown, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SelectOption {
	value: string
	label: string
}

interface SelectProps {
	value: string
	onValueChange: (value: string) => void
	options: SelectOption[]
	placeholder?: string
	className?: string
}

export function Select({ value, onValueChange, options, placeholder = 'Select...', className }: SelectProps) {
	return (
		<SelectPrimitive.Root value={value} onValueChange={onValueChange}>
			<SelectPrimitive.Trigger
				className={cn(
					'inline-flex items-center justify-between rounded-lg border px-3 py-2 text-sm gap-2',
					'bg-white dark:bg-slate-800',
					'border-slate-300 dark:border-slate-600',
					'text-slate-900 dark:text-slate-100',
					'hover:border-slate-400 dark:hover:border-slate-500',
					'focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500',
					'transition-colors duration-150',
					'min-w-[140px]',
					className
				)}
			>
				<SelectPrimitive.Value placeholder={placeholder} />
				<SelectPrimitive.Icon>
					<ChevronDown className="w-4 h-4 text-slate-400" />
				</SelectPrimitive.Icon>
			</SelectPrimitive.Trigger>
			<SelectPrimitive.Portal>
				<SelectPrimitive.Content
					className="z-[9999] overflow-hidden rounded-xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 shadow-xl"
					position="popper"
					sideOffset={4}
				>
					<SelectPrimitive.Viewport className="p-1">
						{options.map(opt => (
							<SelectPrimitive.Item
								key={opt.value}
								value={opt.value}
								className={cn(
									'flex items-center gap-2 px-3 py-2 text-sm rounded-lg cursor-pointer outline-none',
									'text-slate-700 dark:text-slate-200',
									'data-[highlighted]:bg-slate-50 dark:data-[highlighted]:bg-slate-800',
									'data-[highlighted]:text-slate-900 dark:data-[highlighted]:text-white',
									'relative select-none'
								)}
							>
								<SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
								<SelectPrimitive.ItemIndicator className="absolute right-2">
									<Check className="w-4 h-4 text-blue-500" />
								</SelectPrimitive.ItemIndicator>
							</SelectPrimitive.Item>
						))}
					</SelectPrimitive.Viewport>
				</SelectPrimitive.Content>
			</SelectPrimitive.Portal>
		</SelectPrimitive.Root>
	)
}
