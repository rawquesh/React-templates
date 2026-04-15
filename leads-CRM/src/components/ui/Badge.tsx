import type { ReactNode } from "react";

type BadgeVariant = "default" | "primary" | "success" | "warning" | "danger" | "info" | "purple" | "orange" | "muted";

interface BadgeProps {
	children: ReactNode;
	variant?: BadgeVariant;
	size?: "xs" | "sm" | "md";
	dot?: boolean;
	className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
	default: "bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] border border-[var(--color-border)]",
	primary: "bg-[var(--color-primary-soft)] text-[var(--color-primary)] border border-[var(--color-primary-border)]",
	success: "bg-[var(--color-success-soft)] text-[var(--color-success)] border border-green-200 dark:border-green-900",
	warning: "bg-[var(--color-warning-soft)] text-[var(--color-warning)] border border-amber-200 dark:border-amber-900",
	danger: "bg-[var(--color-danger-soft)] text-[var(--color-danger)] border border-red-200 dark:border-red-900",
	info: "bg-[var(--color-info-soft)] text-[var(--color-info)] border border-indigo-200 dark:border-indigo-900",
	purple: "bg-purple-50 text-purple-700 border border-purple-200 dark:bg-purple-950 dark:text-purple-300 dark:border-purple-900",
	orange: "bg-orange-50 text-orange-700 border border-orange-200 dark:bg-orange-950 dark:text-orange-300 dark:border-orange-900",
	muted: "bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] border border-[var(--color-border)]",
};

const dotColors: Record<BadgeVariant, string> = {
	default: "bg-[var(--color-text-muted)]",
	primary: "bg-[var(--color-primary)]",
	success: "bg-[var(--color-success)]",
	warning: "bg-[var(--color-warning)]",
	danger: "bg-[var(--color-danger)]",
	info: "bg-[var(--color-info)]",
	purple: "bg-purple-500",
	orange: "bg-orange-500",
	muted: "bg-[var(--color-text-muted)]",
};

const sizeStyles = {
	xs: "px-1.5 py-0.5 text-[10px] gap-1",
	sm: "px-2 py-0.5 text-xs gap-1.5",
	md: "px-2.5 py-1 text-sm gap-1.5",
};

export function Badge({
	children,
	variant = "default",
	size = "sm",
	dot = false,
	className = "",
}: BadgeProps) {
	return (
		<span
			className={[
				"inline-flex items-center font-medium rounded-full whitespace-nowrap",
				variantStyles[variant],
				sizeStyles[size],
				className,
			]
				.filter(Boolean)
				.join(" ")}
		>
			{dot && (
				<span
					className={["w-1.5 h-1.5 rounded-full flex-shrink-0", dotColors[variant]].join(
						" "
					)}
				/>
			)}
			{children}
		</span>
	);
}

export function StatusDot({ status }: { status: "online" | "away" | "offline" }) {
	const colors = {
		online: "bg-[var(--color-success)]",
		away: "bg-[var(--color-warning)]",
		offline: "bg-[var(--color-text-muted)]",
	};
	return (
		<span
			className={[
				"w-2 h-2 rounded-full",
				colors[status],
				status === "online" ? "animate-pulse" : "",
			].join(" ")}
		/>
	);
}
