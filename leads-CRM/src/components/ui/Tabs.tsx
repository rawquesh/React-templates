import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";

interface Tab {
	id: string;
	label: string;
	count?: number;
	icon?: ReactNode;
}

interface TabsProps {
	tabs: Tab[];
	active: string;
	onChange: (id: string) => void;
}

export function Tabs({ tabs, active, onChange }: TabsProps) {
	return (
		<div className="flex items-center gap-1 p-1 bg-[var(--color-bg-tertiary)] rounded-xl w-fit">
			{tabs.map((tab) => (
				<button
					key={tab.id}
					onClick={() => onChange(tab.id)}
					className={[
						"relative flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200",
						active === tab.id
							? "text-[var(--color-text-primary)]"
							: "text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]",
					].join(" ")}
				>
					{tab.icon}
					{tab.label}
					{tab.count !== undefined && (
						<span
							className={[
								"text-xs px-1.5 py-0.5 rounded-full font-medium",
								active === tab.id
									? "bg-white/20 text-white"
									: "bg-[var(--color-surface)] text-[var(--color-text-muted)]",
							].join(" ")}
						>
							{tab.count}
						</span>
					)}
					{active === tab.id && (
						<motion.div
							layoutId="activeTab"
							className="absolute inset-0 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg shadow-sm -z-10"
							transition={{ type: "spring", damping: 25, stiffness: 300 }}
						/>
					)}
				</button>
			))}
		</div>
	);
}

interface TabPanelProps {
	children: ReactNode;
	isActive: boolean;
}

export function TabPanel({ children, isActive }: TabPanelProps) {
	if (!isActive) return null;
	return (
		<motion.div
			initial={{ opacity: 0, y: 4 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.2 }}
		>
			{children}
		</motion.div>
	);
}
