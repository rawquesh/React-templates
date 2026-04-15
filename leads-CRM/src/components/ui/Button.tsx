import { type ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "outline";
type Size = "xs" | "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: Variant;
	size?: Size;
	loading?: boolean;
	icon?: React.ReactNode;
	iconRight?: React.ReactNode;
}

const variants: Record<Variant, string> = {
	primary:
		"bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] shadow-sm",
	secondary:
		"bg-[var(--color-primary-soft)] text-[var(--color-primary)] hover:opacity-90 shadow-sm",
	ghost:
		"bg-transparent text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] hover:text-[var(--color-text-primary)]",
	outline:
		"bg-transparent border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] hover:text-[var(--color-text-primary)]",
	danger:
		"bg-[var(--color-danger)] text-white hover:opacity-90 shadow-sm",
};

const sizes: Record<Size, string> = {
	xs: "h-7 px-2.5 text-xs gap-1.5 rounded-md",
	sm: "h-8 px-3 text-sm gap-1.5 rounded-lg",
	md: "h-10 px-4 text-sm gap-2 rounded-xl",
	lg: "h-12 px-6 text-base gap-2.5 rounded-xl",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{
			variant = "primary",
			size = "md",
			loading = false,
			icon,
			iconRight,
			children,
			className = "",
			disabled,
			...props
		},
		ref
	) => {
		return (
			<button
				ref={ref}
				disabled={disabled || loading}
				className={[
					"inline-flex items-center justify-center font-medium transition-all duration-200",
					"focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2",
					"disabled:opacity-50 disabled:cursor-not-allowed",
					"active:scale-[0.98]",
					variants[variant],
					sizes[size],
					className,
				]
					.filter(Boolean)
					.join(" ")}
				{...props}
			>
				{loading ? (
					<svg
						className="animate-spin h-4 w-4"
						fill="none"
						viewBox="0 0 24 24"
					>
						<circle
							className="opacity-25"
							cx="12"
							cy="12"
							r="10"
							stroke="currentColor"
							strokeWidth="4"
						/>
						<path
							className="opacity-75"
							fill="currentColor"
							d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
						/>
					</svg>
				) : (
					icon
				)}
				{children && <span>{children}</span>}
				{iconRight && !loading && iconRight}
			</button>
		);
	}
);
Button.displayName = "Button";
