import { useState, useRef, useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface DropdownProps {
	trigger: ReactNode;
	children: ReactNode;
	align?: "left" | "right" | "center";
	width?: string;
}

export function Dropdown({
	trigger,
	children,
	align = "right",
	width = "w-56",
}: DropdownProps) {
	const [isOpen, setIsOpen] = useState(false);
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handler = (e: MouseEvent) => {
			if (ref.current && !ref.current.contains(e.target as Node)) {
				setIsOpen(false);
			}
		};
		document.addEventListener("mousedown", handler);
		return () => document.removeEventListener("mousedown", handler);
	}, []);

	const alignClass = {
		left: "left-0",
		right: "right-0",
		center: "left-1/2 -translate-x-1/2",
	}[align];

	return (
		<div ref={ref} className="relative inline-block">
			<div onClick={() => setIsOpen((v) => !v)}>{trigger}</div>
			<AnimatePresence>
				{isOpen && (
					<motion.div
						initial={{ opacity: 0, scale: 0.95, y: -4 }}
						animate={{ opacity: 1, scale: 1, y: 0 }}
						exit={{ opacity: 0, scale: 0.95, y: -4 }}
						transition={{ duration: 0.15 }}
						className={[
							"absolute top-full mt-2 z-50",
							alignClass,
							width,
						].join(" ")}
					>
						<div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl shadow-lg shadow-black/5 overflow-hidden">
							{children}
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}

interface MenuItemProps {
	icon?: ReactNode;
	label: string;
	description?: string;
	onClick?: () => void;
	danger?: boolean;
	divider?: boolean;
}

export function MenuItem({
	icon,
	label,
	description,
	onClick,
	danger = false,
	divider = false,
}: MenuItemProps) {
	if (divider) {
		return <div className="border-t border-[var(--color-border)] my-1" />;
	}
	return (
		<button
			onClick={onClick}
			className={[
				"w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors duration-150",
				danger
					? "text-[var(--color-danger)] hover:bg-[var(--color-danger-soft)]"
					: "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] hover:text-[var(--color-text-primary)]",
				"focus:outline-none focus-visible:bg-[var(--color-bg-tertiary)]",
			].join(" ")}
		>
			{icon && (
				<span className={danger ? "text-[var(--color-danger)]" : "text-[var(--color-text-muted)]"}>
					{icon}
				</span>
			)}
			<div className="flex flex-col items-start">
				<span>{label}</span>
				{description && (
					<span className="text-xs text-[var(--color-text-muted)]">{description}</span>
				)}
			</div>
		</button>
	);
}
