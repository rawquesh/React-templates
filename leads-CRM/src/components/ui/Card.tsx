import type { ReactNode } from "react";

interface CardProps {
	children: ReactNode;
	className?: string;
	padding?: "none" | "sm" | "md" | "lg";
	onClick?: () => void;
	hoverable?: boolean;
}

const paddingStyles = {
	none: "",
	sm: "p-4",
	md: "p-5",
	lg: "p-6",
};

export function Card({
	children,
	className = "",
	padding = "md",
	onClick,
	hoverable = false,
}: CardProps) {
	return (
		<div
			onClick={onClick}
			className={[
				"bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl",
				"shadow-sm",
				hoverable
					? "cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
					: "",
				paddingStyles[padding],
				className,
			]
				.filter(Boolean)
				.join(" ")}
		>
			{children}
		</div>
	);
}

interface GlassCardProps {
	children: ReactNode;
	className?: string;
	padding?: "sm" | "md" | "lg";
}

export function GlassCard({ children, className = "", padding = "md" }: GlassCardProps) {
	return (
		<div
			className={[
				"bg-[var(--color-bg-glass)] backdrop-blur-xl border border-white/20 rounded-2xl",
				paddingStyles[padding],
				className,
			]
				.filter(Boolean)
				.join(" ")}
		>
			{children}
		</div>
	);
}

interface StatCardProps {
	label: string;
	value: string | number;
	change?: string;
	trend?: "up" | "down" | "neutral";
	icon?: ReactNode;
	iconColor?: string;
}

export function StatCard({ label, value, change, trend, icon, iconColor }: StatCardProps) {
	const isUp = trend === "up";
	const isDown = trend === "down";
	const trendColor = isUp
		? "text-[var(--color-success)]"
		: isDown
		? "text-[var(--color-danger)]"
		: "text-[var(--color-text-muted)]";

	return (
		<Card className="group">
			<div className="flex items-start justify-between mb-3">
				<span className="text-sm font-medium text-[var(--color-text-secondary)]">{label}</span>
				{icon && (
					<div
						className="w-9 h-9 rounded-xl flex items-center justify-center"
						style={{ backgroundColor: `${iconColor}15` }}
					>
						<span style={{ color: iconColor }}>{icon}</span>
					</div>
				)}
			</div>
			<div className="flex items-end justify-between">
				<span className="text-2xl font-bold text-[var(--color-text-primary)] tracking-tight">
					{value}
				</span>
				{change && (
					<span
						className={[
							"text-xs font-medium flex items-center gap-0.5 mb-1",
							trendColor,
						].join(" ")}
					>
						{isUp && (
							<svg width="12" height="12" viewBox="0 0 12 12" fill="none">
								<path d="M6 10V2M6 2L2 6M6 2l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
							</svg>
						)}
						{isDown && (
							<svg width="12" height="12" viewBox="0 0 12 12" fill="none">
								<path d="M6 2v8M6 10l-4-4M6 10l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
							</svg>
						)}
						{change}
					</span>
				)}
			</div>
		</Card>
	);
}
