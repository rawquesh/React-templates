import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

interface Breadcrumb {
	label: string;
	path?: string;
}

interface PageHeaderProps {
	title: string;
	subtitle?: string;
	breadcrumbs?: Breadcrumb[];
	actions?: ReactNode;
	tabs?: ReactNode;
}

export function PageHeader({ title, subtitle, breadcrumbs, actions, tabs }: PageHeaderProps) {
	return (
		<div
			className="px-6 lg:px-8 pt-6 pb-4"
			style={{ borderBottom: "1px solid var(--color-border)" }}
		>
			{breadcrumbs && breadcrumbs.length > 0 && (
				<div className="flex items-center gap-1.5 mb-3">
					{breadcrumbs.map((crumb, i) => (
						<div key={i} className="flex items-center gap-1.5">
							{i > 0 && (
								<ChevronRight
									size={12}
									style={{ color: "var(--color-text-muted)" }}
								/>
							)}
							<span
								className={[
									"text-xs font-medium",
									i === breadcrumbs.length - 1
										? "text-[var(--color-text-primary)]"
										: "text-[var(--color-text-muted)]",
								].join(" ")}
							>
								{crumb.label}
							</span>
						</div>
					))}
				</div>
			)}

			<div className="flex items-start justify-between gap-4">
				<div className="min-w-0">
					<h1 className="text-2xl font-bold text-[var(--color-text-primary)] tracking-tight">
						{title}
					</h1>
					{subtitle && (
						<p className="text-sm text-[var(--color-text-secondary)] mt-1">
							{subtitle}
						</p>
					)}
				</div>
				{actions && <div className="flex items-center gap-3 flex-shrink-0">{actions}</div>}
			</div>

			{tabs && <div className="mt-4">{tabs}</div>}
		</div>
	);
}
