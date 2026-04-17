import { cn } from '@/lib/utils'

interface Column<T> {
	key: keyof T | string
	header: string
	render?: (item: T) => React.ReactNode
	width?: string
	className?: string
}

interface TableProps<T> {
	columns: Column<T>[]
	data: T[]
	className?: string
	emptyMessage?: string
	onRowClick?: (item: T) => void
}

export function Table<T extends { id: string | number }>({
	columns,
	data,
	className,
	emptyMessage = 'No data available',
	onRowClick,
}: TableProps<T>) {
	return (
		<div className={cn('overflow-x-auto', className)}>
			<table className="w-full">
				<thead>
					<tr className="border-b border-default">
						{columns.map(col => (
							<th
								key={String(col.key)}
								className={cn(
									'px-4 py-3 text-left text-xs font-medium text-default-muted uppercase tracking-wider',
									'first:rounded-l-lg last:rounded-r-lg',
									col.className
								)}
								style={{ width: col.width }}
							>
								{col.header}
							</th>
						))}
					</tr>
				</thead>
				<tbody className="divide-y divide-default-subtle">
					{data.length === 0 ? (
						<tr>
							<td colSpan={columns.length} className="px-4 py-12 text-center text-sm text-default-muted">
								{emptyMessage}
							</td>
						</tr>
					) : (
						data.map((item, idx) => (
							<tr
								key={item.id}
								onClick={() => onRowClick?.(item)}
								className={cn(
									'transition-colors duration-100',
									'hover:bg-default-tertiary',
									onRowClick && 'cursor-pointer'
								)}
								style={{ animationDelay: `${idx * 30}ms` }}
							>
								{columns.map(col => (
									<td
										key={String(col.key)}
										className={cn(
											'px-4 py-3 text-sm text-default-secondary',
											col.className
										)}
									>
										{col.render
											? col.render(item)
											: String((item as any)[col.key] ?? '')}
									</td>
								))}
							</tr>
						))
					)}
				</tbody>
			</table>
		</div>
	)
}
