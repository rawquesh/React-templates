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
	default: "bg-(--color-bg-tertiary) text-(--color-text-secondary) border border-(--color-border)",
	primary: "bg-(--color-primary-soft) text-(--color-primary) border border-(--color-primary-border)",
	success: "bg-(--color-success-soft) text-(--color-success) border border-green-200 dark:border-green-900",
	warning: "bg-(--color-warning-soft) text-(--color-warning) border border-amber-200 dark:border-amber-900",
	danger: "bg-(--color-danger-soft) text-(--color-danger) border border-red-200 dark:border-red-900",
	info: "bg-(--color-info-soft) text-(--color-info) border border-indigo-200 dark:border-indigo-900",
	purple: "bg-purple-50 text-purple-700 border border-purple-200 dark:bg-purple-950 dark:text-purple-300 dark:border-purple-900",
	orange: "bg-orange-50 text-orange-700 border border-orange-200 dark:bg-orange-950 dark:text-orange-300 dark:border-orange-900",
	muted: "bg-(--color-bg-tertiary) text-(--color-text-muted) border border-(--color-border)",
};

const dotColors: Record<BadgeVariant, string> = {
	default: "bg-(--color-text-muted)",
	primary: "bg-(--color-primary)",
	success: "bg-(--color-success)",
	warning: "bg-(--color-warning)",
	danger: "bg-(--color-danger)",
	info: "bg-(--color-info)",
	purple: "bg-purple-500",
	orange: "bg-orange-500",
	muted: "bg-(--color-text-muted)",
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
					className={["w-1.5 h-1.5 rounded-full shrink-0", dotColors[variant]].join(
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
		online: "bg-(--color-success)",
		away: "bg-(--color-warning)",
		offline: "bg-(--color-text-muted)",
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
