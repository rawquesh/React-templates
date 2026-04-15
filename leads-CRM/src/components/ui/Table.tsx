import { type ReactNode } from "react";
import { Badge } from "./Badge";

interface Column<T> {
	key: string;
	label: string;
	sortable?: boolean;
	width?: string;
	render?: (item: T) => ReactNode;
}

interface TableProps<T extends { id: string }> {
	columns: Column<T>[];
	data: T[];
	onRowClick?: (item: T) => void;
	emptyMessage?: string;
	selectedIds?: Set<string>;
	onSelect?: (id: string, ctrl: boolean, shift: boolean) => void;
}

export function Table<T extends { id: string }>({
	columns,
	data,
	onRowClick,
	emptyMessage = "No data available",
	selectedIds,
	onSelect,
}: TableProps<T>) {
	if (data.length === 0) {
		return (
			<div className="flex flex-col items-center justify-center py-16 text-center">
				<div className="w-12 h-12 rounded-2xl bg-[var(--color-bg-tertiary)] flex items-center justify-center mb-3">
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="1.5">
						<path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
					</svg>
				</div>
				<p className="text-sm text-[var(--color-text-muted)]">{emptyMessage}</p>
			</div>
		);
	}

	return (
		<div className="overflow-x-auto">
			<table className="w-full">
				<thead>
					<tr className="border-b border-[var(--color-border)]">
						{onSelect && (
							<th className="w-10 px-4 py-3">
								<div className="flex items-center justify-center">
									<input
										type="checkbox"
										className="w-4 h-4 rounded border-[var(--color-border)] text-[var(--color-primary)] focus:ring-[var(--color-primary)]"
										checked={selectedIds?.size === data.length}
										onChange={(e) => {
											if (e.target.checked) {
												data.forEach((d) => onSelect(d.id, false, false));
											} else {
												onSelect(data[0]?.id, false, false);
											}
										}}
									/>
								</div>
							</th>
						)}
						{columns.map((col) => (
							<th
								key={col.key}
								className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]"
								style={{ width: col.width }}
							>
								{col.label}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{data.map((item, index) => (
						<tr
							key={item.id}
							onClick={() => onRowClick?.(item)}
							className={[
								"border-b border-[var(--color-border-subtle)] transition-colors duration-100",
								onRowClick ? "cursor-pointer" : "",
								"hover:bg-[var(--color-bg-tertiary)]/50",
								selectedIds?.has(item.id)
									? "bg-[var(--color-primary-soft)]/30"
									: "",
								index % 2 === 0 ? "bg-[var(--color-surface)]" : "bg-[var(--color-bg)]",
							]
								.filter(Boolean)
								.join(" ")}
						>
							{onSelect && (
								<td className="px-4 py-3.5">
									<div className="flex items-center justify-center">
										<input
											type="checkbox"
											className="w-4 h-4 rounded border-[var(--color-border)] text-[var(--color-primary)] focus:ring-[var(--color-primary)]"
											checked={selectedIds?.has(item.id) ?? false}
											onChange={(e) => {
												e.stopPropagation();
												onSelect(item.id, false, false);
											}}
										/>
									</div>
								</td>
							)}
							{columns.map((col) => (
								<td key={col.key} className="px-4 py-3.5 text-sm text-[var(--color-text-secondary)]">
									{col.render
										? col.render(item)
										: String((item as Record<string, unknown>)[col.key] ?? "")}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

interface PaginationProps {
	current: number;
	total: number;
	onPageChange: (page: number) => void;
}

export function Pagination({ current, total, onPageChange }: PaginationProps) {
	const pages = Array.from({ length: total }, (_, i) => i + 1);
	const visible = pages.filter(
		(p) => p === 1 || p === total || Math.abs(p - current) <= 2
	);

	return (
		<div className="flex items-center gap-1.5 justify-center py-4">
			<button
				onClick={() => onPageChange(current - 1)}
				disabled={current === 1}
				className="w-8 h-8 rounded-lg flex items-center justify-center text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
			>
				<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
					<path d="M10 12L6 8l4-4" strokeLinecap="round" strokeLinejoin="round" />
				</svg>
			</button>
			{visible.map((p, i) => {
				const prev = visible[i - 1];
				const showEllipsis = prev && p - prev > 1;
				return (
					<>
						{showEllipsis && (
							<span key={`ellipsis-${p}`} className="w-8 text-center text-sm text-[var(--color-text-muted)]">
								...
							</span>
						)}
						<button
							key={p}
							onClick={() => onPageChange(p)}
							className={[
								"w-8 h-8 rounded-lg text-sm font-medium transition-all duration-150",
								p === current
									? "bg-[var(--color-primary)] text-white shadow-sm"
									: "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)]",
							].join(" ")}
						>
							{p}
						</button>
					</>
				);
			})}
			<button
				onClick={() => onPageChange(current + 1)}
				disabled={current === total}
				className="w-8 h-8 rounded-lg flex items-center justify-center text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
			>
				<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
					<path d="M6 12l4-4-4-4" strokeLinecap="round" strokeLinejoin="round" />
				</svg>
			</button>
		</div>
	);
}
