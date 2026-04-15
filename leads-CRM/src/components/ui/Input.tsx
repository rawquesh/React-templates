import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	label?: string;
	error?: string;
	hint?: string;
	leftIcon?: ReactNode;
	rightIcon?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
	({ label, error, hint, leftIcon, rightIcon, className = "", ...props }, ref) => {
		return (
			<div className="flex flex-col gap-1.5">
				{label && (
					<label className="text-sm font-medium text-[var(--color-text-primary)]">
						{label}
					</label>
				)}
				<div className="relative">
					{leftIcon && (
						<div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">
							{leftIcon}
						</div>
					)}
					<input
						ref={ref}
						className={[
							"w-full h-10 px-3 text-sm rounded-xl border border-[var(--color-border)]",
							"bg-[var(--color-surface)] text-[var(--color-text-primary)]",
							"placeholder:text-[var(--color-text-muted)]",
							"focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent",
							"transition-all duration-200",
							leftIcon ? "pl-10" : "",
							rightIcon ? "pr-10" : "",
							error ? "border-[var(--color-danger)] focus:ring-[var(--color-danger)]" : "",
							className,
						]
							.filter(Boolean)
							.join(" ")}
						{...props}
					/>
					{rightIcon && (
						<div className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">
							{rightIcon}
						</div>
					)}
				</div>
				{error && <p className="text-xs text-[var(--color-danger)]">{error}</p>}
				{hint && !error && (
					<p className="text-xs text-[var(--color-text-muted)]">{hint}</p>
				)}
			</div>
		);
	}
);
Input.displayName = "Input";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
	label?: string;
	error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
	({ label, error, className = "", ...props }, ref) => {
		return (
			<div className="flex flex-col gap-1.5">
				{label && (
					<label className="text-sm font-medium text-[var(--color-text-primary)]">
						{label}
					</label>
				)}
				<textarea
					ref={ref}
					className={[
						"w-full px-3 py-2.5 text-sm rounded-xl border border-[var(--color-border)]",
						"bg-[var(--color-surface)] text-[var(--color-text-primary)]",
						"placeholder:text-[var(--color-text-muted)]",
						"focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent",
						"transition-all duration-200 resize-none",
						error ? "border-[var(--color-danger)]" : "",
						className,
					]
						.filter(Boolean)
						.join(" ")}
					{...props}
				/>
				{error && <p className="text-xs text-[var(--color-danger)]">{error}</p>}
			</div>
		);
	}
);
Textarea.displayName = "Textarea";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
	label?: string;
	options: { value: string; label: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
	({ label, options, className = "", ...props }, ref) => {
		return (
			<div className="flex flex-col gap-1.5">
				{label && (
					<label className="text-sm font-medium text-[var(--color-text-primary)]">
						{label}
					</label>
				)}
				<select
					ref={ref}
					className={[
						"w-full h-10 px-3 text-sm rounded-xl border border-[var(--color-border)]",
						"bg-[var(--color-surface)] text-[var(--color-text-primary)]",
						"focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent",
						"transition-all duration-200 cursor-pointer",
						"appearance-none",
						"bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2012%2012%22%3E%3Cpath%20fill%3D%22%2364748b%22%20d%3D%22M2%204l4%204%204-4%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_12px_center]",
						className,
					]
						.filter(Boolean)
						.join(" ")}
					{...props}
				>
					{options.map((opt) => (
						<option key={opt.value} value={opt.value}>
							{opt.label}
						</option>
					))}
				</select>
			</div>
		);
	}
);
Select.displayName = "Select";
