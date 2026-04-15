import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
	Mail,
	Phone,
	Calendar,
	FileText,
	TrendingUp,
	TrendingDown,
	CheckCircle,
	Users,
	MessageSquare,
	Filter,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { activities, teamMembers } from "@/data/mockData";
import { formatDate, formatRelativeDate } from "@/utils/formatters";

type ActivityType = "email" | "call" | "meeting" | "note" | "deal_won" | "deal_lost" | "status_change" | "task" | "follow_up";

const activityConfig: Record<ActivityType, { icon: LucideIcon; color: string; label: string }> = {
	email: { icon: Mail, color: "#3b82f6", label: "Email" },
	call: { icon: Phone, color: "#10b981", label: "Call" },
	meeting: { icon: Calendar, color: "#8b5cf6", label: "Meeting" },
	note: { icon: FileText, color: "#f59e0b", label: "Note" },
	deal_won: { icon: TrendingUp, color: "#22c55e", label: "Deal Won" },
	deal_lost: { icon: TrendingDown, color: "#ef4444", label: "Deal Lost" },
	status_change: { icon: Users, color: "#6366f1", label: "Status Change" },
	task: { icon: CheckCircle, color: "#06b6d4", label: "Task" },
	follow_up: { icon: MessageSquare, color: "#ec4899", label: "Follow-up" },
};

const grouped = activities.reduce<Record<string, typeof activities>>((acc, act) => {
	const date = formatDate(act.timestamp);
	if (!acc[date]) acc[date] = [];
	acc[date].push(act);
	return acc;
}, {});

export function ActivitiesPage() {
	const [typeFilter, setTypeFilter] = useState("");
	const [userFilter, setUserFilter] = useState("");

	const filtered = useMemo(() => {
		return activities.filter((a) => {
			if (typeFilter && a.type !== typeFilter) return false;
			if (userFilter && a.user.id !== userFilter) return false;
			return true;
		});
	}, [typeFilter, userFilter]);

	const groupedFiltered = filtered.reduce<Record<string, typeof filtered>>((acc, act) => {
		const date = formatDate(act.timestamp);
		if (!acc[date]) acc[date] = [];
		acc[date].push(act);
		return acc;
	}, {});

	const dates = Object.keys(groupedFiltered).sort(
		(a, b) => new Date(b).getTime() - new Date(a).getTime()
	);

	return (
		<AppShell>
			<div className="min-h-screen">
				<PageHeader
					title="Activities"
					subtitle="Team activity timeline and communication log"
					breadcrumbs={[{ label: "Activities" }]}
				/>

				<div className="p-6 lg:p-8">
					<div className="max-w-4xl mx-auto">
						{/* Filters */}
						<Card padding="sm" className="mb-8">
							<div className="flex flex-wrap items-center gap-3">
								<select
									value={typeFilter}
									onChange={(e) => setTypeFilter(e.target.value)}
									className="h-9 px-3 text-sm rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] cursor-pointer"
								>
									<option value="">All Types</option>
									{Object.entries(activityConfig).map(([key, cfg]) => (
										<option key={key} value={key}>{cfg.label}</option>
									))}
								</select>
								<select
									value={userFilter}
									onChange={(e) => setUserFilter(e.target.value)}
									className="h-9 px-3 text-sm rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] cursor-pointer"
								>
									<option value="">All Team Members</option>
									{teamMembers.map((m) => (
										<option key={m.id} value={m.id}>{m.name}</option>
									))}
								</select>
							</div>
						</Card>

						{/* Timeline */}
						<div className="space-y-8">
							{dates.map((date) => {
								const dayActivities = groupedFiltered[date];
								return (
									<div key={date}>
										<div className="flex items-center gap-4 mb-4">
											<div className="flex-1 h-px bg-[var(--color-border)]" />
											<span className="text-sm font-semibold text-[var(--color-text-muted)] px-3 py-1 rounded-full bg-[var(--color-bg-tertiary)]">
												{date}
											</span>
											<div className="flex-1 h-px bg-[var(--color-border)]" />
										</div>

										<div className="space-y-3">
											{dayActivities.map((activity, i) => {
												const cfg = activityConfig[activity.type as ActivityType] ?? activityConfig.note;
												const Icon = cfg.icon;
												return (
													<motion.div
														key={activity.id}
														initial={{ opacity: 0, x: -8 }}
														animate={{ opacity: 1, x: 0 }}
														transition={{ delay: i * 0.05 }}
													>
														<Card padding="sm">
															<div className="flex items-start gap-4">
																<div
																	className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
																	style={{ backgroundColor: `${cfg.color}15` }}
																>
																	<Icon size={18} style={{ color: cfg.color }} />
																</div>
																<div className="flex-1 min-w-0">
																	<div className="flex items-center gap-2 mb-1">
																		<Badge
																			variant={
																				activity.type === "deal_won" ? "success" :
																				activity.type === "deal_lost" ? "danger" :
																				"muted"
																			}
																			size="xs"
																		>
																			{cfg.label}
																		</Badge>
																		<span className="text-xs text-[var(--color-text-muted)]">
																			{new Date(activity.timestamp).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
																		</span>
																	</div>
																	<p className="text-sm text-[var(--color-text-secondary)]">
																		<strong className="font-semibold text-[var(--color-text-primary)]">{activity.user.name}</strong>{" "}
																		{activity.title.replace(`${activity.user.name} `, "")}
																	</p>
																	{activity.description && (
																		<p className="text-xs text-[var(--color-text-muted)] mt-1.5 leading-relaxed">
																			{activity.description}
																		</p>
																	)}
																</div>
															</div>
														</Card>
													</motion.div>
												);
											})}
										</div>
									</div>
								);
							})}
						</div>
					</div>
				</div>
			</div>
		</AppShell>
	);
}
