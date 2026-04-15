import { type ReactNode } from "react";
import { motion } from "framer-motion";
import {
	Mail,
	Phone,
	Calendar,
	FileText,
	TrendingUp,
	TrendingDown,
	CheckCircle,
	XCircle,
	MessageSquare,
	PhoneCall,
	Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type ActivityType = "email" | "call" | "meeting" | "note" | "deal_won" | "deal_lost" | "status_change" | "task" | "follow_up";

const activityIcons: Record<ActivityType, LucideIcon> = {
	email: Mail,
	call: Phone,
	meeting: Calendar,
	note: FileText,
	deal_won: TrendingUp,
	deal_lost: TrendingDown,
	status_change: Users,
	task: CheckCircle,
	follow_up: MessageSquare,
};

const activityColors: Record<ActivityType, string> = {
	email: "#3b82f6",
	call: "#10b981",
	meeting: "#8b5cf6",
	note: "#f59e0b",
	deal_won: "#22c55e",
	deal_lost: "#ef4444",
	status_change: "#6366f1",
	task: "#06b6d4",
	follow_up: "#ec4899",
};

interface TimelineItem {
	id: string;
	type: ActivityType;
	title: string;
	description?: string;
	user?: { name: string; initials: string; color?: string };
	timestamp: string;
	icon?: LucideIcon;
}

interface TimelineProps {
	items: TimelineItem[];
}

export function Timeline({ items }: TimelineProps) {
	return (
		<div className="relative">
			<div className="absolute left-5 top-0 bottom-0 w-px bg-[var(--color-border)]" />
			<div className="space-y-4">
				{items.map((item, index) => {
					const Icon = item.icon ?? activityIcons[item.type] ?? FileText;
					const color = activityColors[item.type] ?? "#6b7280";

					return (
						<motion.div
							key={item.id}
							initial={{ opacity: 0, x: -8 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: index * 0.05, duration: 0.3 }}
							className="relative flex gap-4 pl-0"
						>
							<div
								className="relative z-10 w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border-2 border-[var(--color-surface)]"
								style={{ backgroundColor: `${color}15` }}
							>
								<Icon size={16} style={{ color }} />
							</div>
							<div className="flex-1 min-w-0 pb-1">
								<div className="flex items-start justify-between gap-2">
									<div>
										<p className="text-sm font-medium text-[var(--color-text-primary)]">{item.title}</p>
										{item.description && (
											<p className="text-xs text-[var(--color-text-muted)] mt-0.5">{item.description}</p>
										)}
									</div>
									<span className="text-xs text-[var(--color-text-muted)] whitespace-nowrap">
										{formatTime(item.timestamp)}
									</span>
								</div>
								{item.user && (
									<div className="flex items-center gap-1.5 mt-2">
										<div
											className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-semibold"
											style={{ backgroundColor: `${item.user.color ?? "#3b82f6"}20`, color: item.user.color ?? "#3b82f6" }}
										>
											{item.user.initials}
										</div>
										<span className="text-xs text-[var(--color-text-muted)]">{item.user.name}</span>
									</div>
								)}
							</div>
						</motion.div>
					);
				})}
			</div>
		</div>
	);
}

function formatTime(timestamp: string): string {
	const date = new Date(timestamp);
	const now = new Date();
	const diff = now.getTime() - date.getTime();
	const hours = Math.floor(diff / (1000 * 60 * 60));
	const days = Math.floor(hours / 24);

	if (hours < 1) return "Just now";
	if (hours < 24) return `${hours}h ago`;
	if (days === 1) return "Yesterday";
	if (days < 7) return `${days}d ago`;
	return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

interface EmptyStateProps {
	icon?: ReactNode;
	title: string;
	description?: string;
	action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
	return (
		<div className="flex flex-col items-center justify-center py-16 px-4 text-center">
			{icon && (
				<div className="w-14 h-14 rounded-2xl bg-[var(--color-bg-tertiary)] flex items-center justify-center mb-4 text-[var(--color-text-muted)]">
					{icon}
				</div>
			)}
			<h3 className="text-base font-semibold text-[var(--color-text-primary)] mb-1">{title}</h3>
			{description && (
				<p className="text-sm text-[var(--color-text-muted)] max-w-sm">{description}</p>
			)}
			{action && <div className="mt-4">{action}</div>}
		</div>
	);
}
