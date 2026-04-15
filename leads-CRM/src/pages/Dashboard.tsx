import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
	Users,
	TrendingUp,
	Trophy,
	Target,
	DollarSign,
	Zap,
	ArrowRight,
	Calendar,
	Clock,
	ChevronRight,
	MoreHorizontal,
} from "lucide-react";
import {
	AreaChart,
	Area,
	BarChart,
	Bar,
	PieChart,
	Pie,
	Cell,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
	Legend,
} from "recharts";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, StatCard, GlassCard } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { kpiCards, deals, leads, meetings, tasks, activities, reportData, contacts } from "@/data/mockData";
import { formatCurrency, formatRelativeDate, formatDate } from "@/utils/formatters";
import { leadStatuses } from "@/config/theme";
import { branding } from "@/config/branding";

const iconMap: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
	Users,
	TrendingUp,
	Trophy,
	Target,
	DollarSign,
	Zap,
};

const COLORS = ["#3b82f6", "#8b5cf6", "#10b981", "#f59e0b", "#ef4444", "#06b6d4", "#ec4899"];

const dealStages = [
	{ value: "new", label: "New", color: "info" },
	{ value: "contacted", label: "Contacted", color: "primary" },
	{ value: "qualified", label: "Qualified", color: "warning" },
	{ value: "proposal", label: "Proposal Sent", color: "purple" },
	{ value: "negotiation", label: "Negotiation", color: "orange" },
	{ value: "won", label: "Won", color: "success" },
	{ value: "lost", label: "Lost", color: "danger" },
];

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; color: string; name: string }>; label?: string }) {
	if (!active || !payload?.length) return null;
	return (
		<div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl px-3 py-2 shadow-lg">
			<p className="text-xs font-semibold text-[var(--color-text-primary)] mb-1">{label}</p>
			{payload.map((entry, i) => (
				<p key={i} className="text-xs" style={{ color: entry.color }}>
					{entry.name}: {entry.value}
				</p>
			))}
		</div>
	);
}

export function DashboardPage() {
	const navigate = useNavigate();
	const [timeRange, setTimeRange] = useState("6m");

	const activeDeals = deals.filter((d) => !["won", "lost"].includes(d.stage));
	const pipelineByStage = dealStages.map((stage) => ({
		name: stage.label,
		value: activeDeals.filter((d) => d.stage === stage.value).reduce((s, d) => s + d.amount, 0),
		color: COLORS[dealStages.indexOf(stage) % COLORS.length],
	})).filter((s) => s.value > 0);

	const upcomingMeetings = meetings.filter((m) => m.status === "scheduled").slice(0, 4);
	const pendingTasks = tasks.filter((t) => t.status === "pending").slice(0, 5);
	const recentActivities = activities.slice(0, 6);

	const stageColorMap: Record<string, string> = {
		new: "#3b82f6",
		contacted: "#6366f1",
		qualified: "#f59e0b",
		proposal: "#8b5cf6",
		negotiation: "#f97316",
		won: "#22c55e",
		lost: "#ef4444",
	};

	return (
		<AppShell>
			<div className="min-h-screen">
				<PageHeader
					title="Dashboard"
					subtitle={`Good morning, Alexandra. Here's what's happening with ${branding.user.name.split(" ")[0]}'s pipeline today.`}
					breadcrumbs={[{ label: "Dashboard" }]}
				/>

				<div className="p-6 lg:p-8 space-y-8">
					{/* KPI Cards */}
					<div className="grid grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6 gap-4">
						{kpiCards.map((kpi, i) => {
							const Icon = iconMap[kpi.icon] ?? Users;
							return (
								<motion.div
									key={kpi.label}
									initial={{ opacity: 0, y: 16 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: i * 0.07, duration: 0.4 }}
								>
									<StatCard
										label={kpi.label}
										value={kpi.value}
										change={kpi.change}
										trend={kpi.trend}
										icon={<Icon size={18} style={{ color: kpi.color }} />}
										iconColor={kpi.color}
									/>
								</motion.div>
							);
						})}
					</div>

					{/* Charts Row */}
					<div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
						{/* Revenue Trend */}
						<motion.div
							initial={{ opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.1, duration: 0.4 }}
							className="xl:col-span-2"
						>
							<Card padding="none">
								<div className="px-5 pt-5 pb-3 flex items-center justify-between">
									<div>
										<h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Revenue & Pipeline Trend</h3>
										<p className="text-xs text-[var(--color-text-muted)] mt-0.5">Monthly performance over the last 6 months</p>
									</div>
									<div className="flex items-center gap-1 p-1 bg-[var(--color-bg-tertiary)] rounded-lg">
										{["1m", "3m", "6m"].map((r) => (
											<button
												key={r}
												onClick={() => setTimeRange(r)}
												className={[
													"px-3 py-1 text-xs font-medium rounded-md transition-all",
													timeRange === r
														? "bg-[var(--color-surface)] text-[var(--color-text-primary)] shadow-sm"
														: "text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]",
												].join(" ")}
											>
												{r}
											</button>
										))}
									</div>
								</div>
								<ResponsiveContainer width="100%" height={240}>
									<AreaChart data={reportData.monthlyTrends} margin={{ top: 5, right: 16, left: -10, bottom: 0 }}>
										<defs>
											<linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
												<stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
												<stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
											</linearGradient>
											<linearGradient id="colorDeals" x1="0" y1="0" x2="0" y2="1">
												<stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
												<stop offset="95%" stopColor="#10b981" stopOpacity={0} />
											</linearGradient>
										</defs>
										<CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
										<XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--color-text-muted)" }} axisLine={false} tickLine={false} />
										<YAxis tick={{ fontSize: 11, fill: "var(--color-text-muted)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
										<Tooltip content={<CustomTooltip />} />
										<Area type="monotone" dataKey="revenue" name="Revenue" stroke="#3b82f6" strokeWidth={2} fill="url(#colorRevenue)" dot={false} />
										<Area type="monotone" dataKey="deals" name="Deals" stroke="#10b981" strokeWidth={2} fill="url(#colorDeals)" dot={false} />
									</AreaChart>
								</ResponsiveContainer>
							</Card>
						</motion.div>

						{/* Pipeline by Stage */}
						<motion.div
							initial={{ opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.2, duration: 0.4 }}
						>
							<Card padding="none">
								<div className="px-5 pt-5 pb-3">
									<h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Pipeline by Stage</h3>
									<p className="text-xs text-[var(--color-text-muted)] mt-0.5">Active deal distribution</p>
								</div>
								<ResponsiveContainer width="100%" height={180}>
									<PieChart>
										<Pie
											data={pipelineByStage}
											cx="50%"
											cy="50%"
											innerRadius={50}
											outerRadius={80}
											paddingAngle={3}
											dataKey="value"
										>
											{pipelineByStage.map((entry, index) => (
												<Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
											))}
										</Pie>
										<Tooltip
											formatter={(value: number) => formatCurrency(value, true)}
											contentStyle={{
												backgroundColor: "var(--color-surface)",
												border: "1px solid var(--color-border)",
												borderRadius: "12px",
												boxShadow: "var(--shadow-lg)",
												fontSize: "12px",
											}}
										/>
									</PieChart>
								</ResponsiveContainer>
								<div className="px-5 pb-5 space-y-1.5">
									{pipelineByStage.map((stage) => (
										<div key={stage.name} className="flex items-center justify-between">
											<div className="flex items-center gap-2">
												<div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: stage.color }} />
												<span className="text-xs text-[var(--color-text-secondary)]">{stage.name}</span>
											</div>
											<span className="text-xs font-medium text-[var(--color-text-primary)]">{formatCurrency(stage.value, true)}</span>
										</div>
									))}
								</div>
							</Card>
						</motion.div>
					</div>

					{/* Middle Row: Lead Source + Deals + Quick Actions */}
					<div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
						{/* Lead Source Performance */}
						<motion.div
							initial={{ opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.3, duration: 0.4 }}
						>
							<Card padding="none">
								<div className="px-5 pt-5 pb-3 flex items-center justify-between">
									<div>
										<h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Lead Source Performance</h3>
										<p className="text-xs text-[var(--color-text-muted)] mt-0.5">Conversion by channel</p>
									</div>
								</div>
								<ResponsiveContainer width="100%" height={200}>
									<BarChart data={reportData.leadSources.slice(0, 6)} layout="vertical" margin={{ top: 0, right: 16, left: 10, bottom: 0 }}>
										<CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
										<XAxis type="number" tick={{ fontSize: 10, fill: "var(--color-text-muted)" }} axisLine={false} tickLine={false} />
										<YAxis type="category" dataKey="source" tick={{ fontSize: 11, fill: "var(--color-text-muted)" }} axisLine={false} tickLine={false} width={90} />
										<Tooltip
											formatter={(value: number, name: string) => [value, name]}
											contentStyle={{
												backgroundColor: "var(--color-surface)",
												border: "1px solid var(--color-border)",
												borderRadius: "12px",
												boxShadow: "var(--shadow-lg)",
												fontSize: "12px",
											}}
										/>
										<Bar dataKey="leads" name="Leads" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={12} opacity={0.85} />
										<Bar dataKey="conversions" name="Conversions" fill="#10b981" radius={[0, 4, 4, 0]} barSize={12} opacity={0.85} />
									</BarChart>
								</ResponsiveContainer>
							</Card>
						</motion.div>

						{/* Active Deals */}
						<motion.div
							initial={{ opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.35, duration: 0.4 }}
						>
							<Card padding="none" className="flex flex-col">
								<div className="px-5 pt-5 pb-3 flex items-center justify-between">
									<div>
										<h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Active Deals</h3>
										<p className="text-xs text-[var(--color-text-muted)] mt-0.5">{activeDeals.length} deals in pipeline</p>
									</div>
									<button
										onClick={() => navigate("/pipeline")}
										className="text-xs text-[var(--color-primary)] font-medium hover:underline flex items-center gap-1"
									>
										View all <ChevronRight size={12} />
									</button>
								</div>
								<div className="flex-1 overflow-y-auto px-5 pb-5 space-y-2.5 max-h-60">
									{activeDeals.slice(0, 5).map((deal) => (
										<div
											key={deal.id}
											className="flex items-center justify-between p-3 rounded-xl bg-[var(--color-bg)] hover:bg-[var(--color-bg-tertiary)] transition-colors cursor-pointer"
											onClick={() => navigate("/pipeline")}
										>
											<div className="min-w-0">
												<p className="text-sm font-medium text-[var(--color-text-primary)] truncate">{deal.title}</p>
												<div className="flex items-center gap-2 mt-0.5">
													<Badge
														variant={
															deal.stage === "negotiation"
																? "orange"
																: deal.stage === "qualified"
																? "warning"
																: "primary"
														}
														size="xs"
													>
														{dealStages.find((s) => s.value === deal.stage)?.label}
													</Badge>
													<span className="text-xs text-[var(--color-text-muted)]">{deal.owner.name.split(" ")[0]}</span>
												</div>
											</div>
											<span className="text-sm font-semibold text-[var(--color-text-primary)] whitespace-nowrap ml-3">
												{formatCurrency(deal.amount, true)}
											</span>
										</div>
									))}
								</div>
							</Card>
						</motion.div>

						{/* Quick Actions */}
						<motion.div
							initial={{ opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.4, duration: 0.4 }}
						>
							<Card padding="none">
								<div className="px-5 pt-5 pb-3">
									<h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Quick Actions</h3>
									<p className="text-xs text-[var(--color-text-muted)] mt-0.5">Common tasks</p>
								</div>
								<div className="px-5 pb-5 space-y-2">
									{[
										{ label: "Add new lead", path: "/leads", icon: "→", color: "#3b82f6" },
										{ label: "View pipeline", path: "/pipeline", icon: "→", color: "#8b5cf6" },
										{ label: "Schedule meeting", path: "/meetings", icon: "→", color: "#10b981" },
										{ label: "Create task", path: "/tasks", icon: "→", color: "#f59e0b" },
										{ label: "View reports", path: "/reports", icon: "→", color: "#6366f1" },
									].map((action) => (
										<button
											key={action.label}
											onClick={() => navigate(action.path)}
											className="w-full flex items-center justify-between p-3 rounded-xl bg-[var(--color-bg)] hover:bg-[var(--color-bg-tertiary)] transition-colors group"
										>
											<div className="flex items-center gap-3">
												<div
													className="w-8 h-8 rounded-lg flex items-center justify-center"
													style={{ backgroundColor: `${action.color}15` }}
												>
													<span style={{ color: action.color }} className="text-sm">
														<ArrowRight size={14} />
													</span>
												</div>
												<span className="text-sm font-medium text-[var(--color-text-primary)]">{action.label}</span>
											</div>
										</button>
									))}
								</div>
							</Card>
						</motion.div>
					</div>

					{/* Bottom Row: Upcoming + Tasks + Recent */}
					<div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
						{/* Upcoming Meetings */}
						<motion.div
							initial={{ opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.45, duration: 0.4 }}
						>
							<Card padding="none">
								<div className="px-5 pt-5 pb-3 flex items-center justify-between">
									<div>
										<h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Upcoming Meetings</h3>
										<p className="text-xs text-[var(--color-text-muted)] mt-0.5">{upcomingMeetings.length} scheduled</p>
									</div>
									<button
										onClick={() => navigate("/meetings")}
										className="text-xs text-[var(--color-primary)] font-medium hover:underline flex items-center gap-1"
									>
										View all <ChevronRight size={12} />
									</button>
								</div>
								<div className="px-5 pb-5 space-y-3">
									{upcomingMeetings.map((meeting) => (
										<div
											key={meeting.id}
											className="flex items-start gap-3 p-3 rounded-xl bg-[var(--color-bg)] hover:bg-[var(--color-bg-tertiary)] transition-colors cursor-pointer"
											onClick={() => navigate("/meetings")}
										>
											<div
												className="w-10 h-10 rounded-xl flex flex-col items-center justify-center flex-shrink-0"
												style={{ backgroundColor: "var(--color-primary-soft)" }}
											>
												<span className="text-[10px] font-semibold uppercase" style={{ color: "var(--color-primary)" }}>
													{new Date(meeting.date).toLocaleDateString("en-US", { month: "short" })}
												</span>
												<span className="text-base font-bold leading-none" style={{ color: "var(--color-primary)" }}>
													{new Date(meeting.date).getDate()}
												</span>
											</div>
											<div className="min-w-0 flex-1">
												<p className="text-sm font-medium text-[var(--color-text-primary)] truncate">{meeting.title}</p>
												<div className="flex items-center gap-2 mt-1">
													<Clock size={10} className="text-[var(--color-text-muted)]" />
													<span className="text-xs text-[var(--color-text-muted)]">{meeting.time}</span>
													<span className="text-xs text-[var(--color-text-muted)]">·</span>
													<span className="text-xs text-[var(--color-text-muted)]">{meeting.type}</span>
												</div>
											</div>
										</div>
									))}
								</div>
							</Card>
						</motion.div>

						{/* Today's Tasks */}
						<motion.div
							initial={{ opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.5, duration: 0.4 }}
						>
							<Card padding="none">
								<div className="px-5 pt-5 pb-3 flex items-center justify-between">
									<div>
										<h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Today's Tasks</h3>
										<p className="text-xs text-[var(--color-text-muted)] mt-0.5">{pendingTasks.length} pending</p>
									</div>
									<button
										onClick={() => navigate("/tasks")}
										className="text-xs text-[var(--color-primary)] font-medium hover:underline flex items-center gap-1"
									>
										View all <ChevronRight size={12} />
									</button>
								</div>
								<div className="px-5 pb-5 space-y-2">
									{pendingTasks.map((task) => {
										const priorityColors: Record<string, string> = {
											high: "#f59e0b",
											urgent: "#ef4444",
											medium: "#3b82f6",
											low: "#94a3b8",
										};
										const color = priorityColors[task.priority] ?? "#94a3b8";
										return (
											<div
												key={task.id}
												className="flex items-center gap-3 p-3 rounded-xl bg-[var(--color-bg)] hover:bg-[var(--color-bg-tertiary)] transition-colors cursor-pointer"
												onClick={() => navigate("/tasks")}
											>
												<div
													className="w-1.5 h-8 rounded-full flex-shrink-0"
													style={{ backgroundColor: color }}
												/>
												<div className="min-w-0 flex-1">
													<p className="text-sm font-medium text-[var(--color-text-primary)] truncate">{task.title}</p>
													<p className="text-xs text-[var(--color-text-muted)] mt-0.5">
														{task.dueDate && `Due ${formatRelativeDate(task.dueDate)}`}
													</p>
												</div>
												<Badge variant={task.priority === "urgent" ? "danger" : task.priority === "high" ? "warning" : "muted"} size="xs">
													{task.priority}
												</Badge>
											</div>
										);
									})}
								</div>
							</Card>
						</motion.div>

						{/* Recent Activity */}
						<motion.div
							initial={{ opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.55, duration: 0.4 }}
						>
							<Card padding="none">
								<div className="px-5 pt-5 pb-3 flex items-center justify-between">
									<div>
										<h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Recent Activity</h3>
										<p className="text-xs text-[var(--color-text-muted)] mt-0.5">Team updates</p>
									</div>
									<button
										onClick={() => navigate("/activities")}
										className="text-xs text-[var(--color-primary)] font-medium hover:underline flex items-center gap-1"
									>
										View all <ChevronRight size={12} />
									</button>
								</div>
								<div className="px-5 pb-5 space-y-3">
									{recentActivities.map((activity) => {
										const typeColors: Record<string, string> = {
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
										const color = typeColors[activity.type] ?? "#6b7280";
										return (
											<div
												key={activity.id}
												className="flex items-start gap-3"
											>
												<div
													className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
													style={{ backgroundColor: `${color}15` }}
												>
													<div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
												</div>
												<div className="min-w-0 flex-1">
													<p className="text-sm text-[var(--color-text-secondary)]">
														<strong className="font-medium text-[var(--color-text-primary)]">{activity.user.name.split(" ")[0]}</strong>{" "}
														{activity.title.replace(new RegExp(`^${activity.user.name} `), "")}
													</p>
													<p className="text-xs text-[var(--color-text-muted)] mt-0.5">{formatRelativeDate(activity.timestamp)}</p>
												</div>
											</div>
										);
									})}
								</div>
							</Card>
						</motion.div>
					</div>

					{/* Recent Leads */}
					<motion.div
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.6, duration: 0.4 }}
					>
						<Card padding="none">
							<div className="px-5 pt-5 pb-3 flex items-center justify-between">
								<div>
									<h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Recent Leads</h3>
									<p className="text-xs text-[var(--color-text-muted)] mt-0.5">Latest added leads</p>
								</div>
								<button
									onClick={() => navigate("/leads")}
									className="text-xs text-[var(--color-primary)] font-medium hover:underline flex items-center gap-1"
								>
									View all <ChevronRight size={12} />
								</button>
							</div>
							<div className="overflow-x-auto">
								<table className="w-full">
									<thead>
										<tr className="border-t border-[var(--color-border)]">
											<th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Lead</th>
											<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Company</th>
											<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Source</th>
											<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Status</th>
											<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Value</th>
											<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Assigned</th>
											<th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Action</th>
										</tr>
									</thead>
									<tbody>
										{leads.slice(0, 6).map((lead) => {
											const status = leadStatuses.find((s) => s.value === lead.status);
											return (
												<tr
													key={lead.id}
													className="border-t border-[var(--color-border-subtle)] hover:bg-[var(--color-bg-tertiary)]/50 transition-colors cursor-pointer"
													onClick={() => navigate(`/leads/${lead.id}`)}
												>
													<td className="px-5 py-3.5">
														<div className="flex items-center gap-3">
															<Avatar name={lead.name} size="sm" color="#3b82f6" />
															<div>
																<p className="text-sm font-medium text-[var(--color-text-primary)]">{lead.name}</p>
																<p className="text-xs text-[var(--color-text-muted)]">{lead.email}</p>
															</div>
														</div>
													</td>
													<td className="px-4 py-3.5 text-sm text-[var(--color-text-secondary)]">{lead.company}</td>
													<td className="px-4 py-3.5 text-sm text-[var(--color-text-secondary)]">{lead.source}</td>
													<td className="px-4 py-3.5">
														<Badge variant={(status?.color as "primary" | "success" | "warning" | "danger" | "info" | "purple" | "orange") ?? "default"} size="sm">
															{status?.label ?? lead.status}
														</Badge>
													</td>
													<td className="px-4 py-3.5 text-sm font-medium text-[var(--color-text-primary)]">
														{formatCurrency(lead.estimatedValue, true)}
													</td>
													<td className="px-4 py-3.5">
														<Avatar name={lead.assignedTo.name} size="xs" color={lead.assignedTo.color} />
													</td>
													<td className="px-4 py-3.5 text-right">
														<button className="p-1 rounded-lg hover:bg-[var(--color-bg-tertiary)] transition-colors">
															<MoreHorizontal size={14} className="text-[var(--color-text-muted)]" />
														</button>
													</td>
												</tr>
											);
										})}
									</tbody>
								</table>
							</div>
						</Card>
					</motion.div>
				</div>
			</div>
		</AppShell>
	);
}
