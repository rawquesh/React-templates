import { useState } from "react";
import { motion } from "framer-motion";
import {
	Download,
	TrendingUp,
	TrendingDown,
	Users,
	DollarSign,
	Target,
	Clock,
} from "lucide-react";
import {
	AreaChart,
	Area,
	BarChart,
	Bar,
	LineChart,
	Line,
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
import { Card, StatCard } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { reportData } from "@/data/mockData";
import { formatCurrency } from "@/utils/formatters";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4"];

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; color: string; name: string }>; label?: string }) {
	if (!active || !payload?.length) return null;
	return (
		<div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl px-3 py-2 shadow-lg">
			<p className="text-xs font-semibold text-[var(--color-text-primary)] mb-1">{label}</p>
			{payload.map((entry, i) => (
				<p key={i} className="text-xs" style={{ color: entry.color }}>{entry.name}: {typeof entry.value === "number" ? (entry.name.includes("Revenue") || entry.name.includes("Value") ? formatCurrency(entry.value, true) : entry.value) : entry.value}</p>
			))}
		</div>
	);
}

export function ReportsPage() {
	const [dateRange, setDateRange] = useState("6m");

	return (
		<AppShell>
			<div className="min-h-screen">
				<PageHeader
					title="Reports & Performance"
					subtitle="Analytics and insights for your sales pipeline"
					breadcrumbs={[{ label: "Reports" }]}
					actions={
						<div className="flex items-center gap-2">
							<select
								value={dateRange}
								onChange={(e) => setDateRange(e.target.value)}
								className="h-9 px-3 text-sm rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
							>
								<option value="1m">Last 30 days</option>
								<option value="3m">Last 3 months</option>
								<option value="6m">Last 6 months</option>
								<option value="12m">Last 12 months</option>
							</select>
							<Button variant="outline" size="sm" icon={<Download size={14} />}>
								Export Report
							</Button>
						</div>
					}
				/>

				<div className="p-6 lg:p-8 space-y-8">
					{/* KPI Overview */}
					<div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
						<StatCard label="Total Leads" value="127" change="+14.2%" trend="up" icon={<Users size={18} style={{ color: "#3b82f6" }} />} iconColor="#3b82f6" />
						<StatCard label="Pipeline Value" value="$428K" change="+18.5%" trend="up" icon={<DollarSign size={18} style={{ color: "#10b981" }} />} iconColor="#10b981" />
						<StatCard label="Won Revenue" value="$234K" change="+22.1%" trend="up" icon={<TrendingUp size={18} style={{ color: "#8b5cf6" }} />} iconColor="#8b5cf6" />
						<StatCard label="Conversion Rate" value="28.5%" change="+3.2%" trend="up" icon={<Target size={18} style={{ color: "#f59e0b" }} />} iconColor="#f59e0b" />
					</div>

					{/* Charts Row */}
					<div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
						{/* Revenue Trend */}
						<Card>
							<h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-1">Revenue Trend</h3>
							<p className="text-xs text-[var(--color-text-muted)] mb-4">Monthly revenue over time</p>
							<ResponsiveContainer width="100%" height={260}>
								<AreaChart data={reportData.monthlyTrends} margin={{ top: 5, right: 16, left: -10, bottom: 0 }}>
									<defs>
										<linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
											<stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
											<stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
										</linearGradient>
									</defs>
									<CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
									<XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--color-text-muted)" }} axisLine={false} tickLine={false} />
									<YAxis tick={{ fontSize: 11, fill: "var(--color-text-muted)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
									<Tooltip content={<CustomTooltip />} />
									<Area type="monotone" dataKey="revenue" name="Revenue" stroke="#3b82f6" strokeWidth={2} fill="url(#revGrad)" />
								</AreaChart>
							</ResponsiveContainer>
						</Card>

						{/* Win/Loss Ratio */}
						<Card>
							<h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-1">Win/Loss Ratio</h3>
							<p className="text-xs text-[var(--color-text-muted)] mb-4">Deal outcome breakdown</p>
							<ResponsiveContainer width="100%" height={260}>
								<PieChart>
									<Pie
										data={[
											{ name: "Won", value: reportData.winLoss.won, color: "#22c55e" },
											{ name: "Lost", value: reportData.winLoss.lost, color: "#ef4444" },
											{ name: "Open", value: reportData.winLoss.open, color: "#3b82f6" },
										]}
										cx="50%"
										cy="50%"
										innerRadius={70}
										outerRadius={110}
										paddingAngle={4}
										dataKey="value"
									>
										{[
											{ name: "Won", value: reportData.winLoss.won, color: "#22c55e" },
											{ name: "Lost", value: reportData.winLoss.lost, color: "#ef4444" },
											{ name: "Open", value: reportData.winLoss.open, color: "#3b82f6" },
										].map((entry, index) => (
											<Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
										))}
									</Pie>
									<Tooltip content={<CustomTooltip />} />
								</PieChart>
							</ResponsiveContainer>
							<div className="flex justify-center gap-6 mt-2">
								{[
									{ name: "Won", value: reportData.winLoss.won, color: "#22c55e" },
									{ name: "Lost", value: reportData.winLoss.lost, color: "#ef4444" },
									{ name: "Open", value: reportData.winLoss.open, color: "#3b82f6" },
								].map((item) => (
									<div key={item.name} className="flex items-center gap-2">
										<div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
										<span className="text-xs text-[var(--color-text-secondary)]">{item.name}: {item.value}</span>
									</div>
								))}
							</div>
						</Card>
					</div>

					{/* Lead Source Performance */}
					<Card>
						<h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-1">Lead Source Performance</h3>
						<p className="text-xs text-[var(--color-text-muted)] mb-4">Conversion rate and revenue by channel</p>
						<ResponsiveContainer width="100%" height={280}>
							<BarChart data={reportData.leadSources} layout="vertical" margin={{ top: 0, right: 40, left: 100, bottom: 0 }}>
								<CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
								<XAxis type="number" tick={{ fontSize: 10, fill: "var(--color-text-muted)" }} axisLine={false} tickLine={false} />
								<YAxis type="category" dataKey="source" tick={{ fontSize: 11, fill: "var(--color-text-muted)" }} axisLine={false} tickLine={false} width={95} />
								<Tooltip content={<CustomTooltip />} />
								<Bar dataKey="leads" name="Leads" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={14} opacity={0.8} />
								<Bar dataKey="conversions" name="Conversions" fill="#10b981" radius={[0, 4, 4, 0]} barSize={14} opacity={0.8} />
								<Bar dataKey="value" name="Value ($)" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={14} opacity={0.8} />
							</BarChart>
						</ResponsiveContainer>
					</Card>

					{/* Team Performance Table */}
					<Card padding="none">
						<div className="px-5 pt-5 pb-3">
							<h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Team Performance</h3>
							<p className="text-xs text-[var(--color-text-muted)] mt-0.5">Individual contribution metrics</p>
						</div>
						<div className="overflow-x-auto">
							<table className="w-full">
								<thead>
									<tr className="border-t border-[var(--color-border)]">
										<th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Team Member</th>
										<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Role</th>
										<th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Leads</th>
										<th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Deals</th>
										<th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Revenue</th>
										<th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Conv. Rate</th>
										<th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Score</th>
									</tr>
								</thead>
								<tbody>
									{reportData.teamPerformance.map((member) => (
										<tr
											key={member.id}
											className="border-t border-[var(--color-border-subtle)] hover:bg-[var(--color-bg-tertiary)]/50 transition-colors"
										>
											<td className="px-5 py-3.5">
												<div className="flex items-center gap-3">
													<div
														className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold"
														style={{ backgroundColor: `${member.color}20`, color: member.color }}
													>
														{member.initials}
													</div>
													<span className="text-sm font-medium text-[var(--color-text-primary)]">{member.name}</span>
												</div>
											</td>
											<td className="px-4 py-3.5 text-sm text-[var(--color-text-secondary)]">{member.role}</td>
											<td className="px-4 py-3.5 text-sm text-right text-[var(--color-text-primary)] font-medium">{member.leads}</td>
											<td className="px-4 py-3.5 text-sm text-right text-[var(--color-text-primary)] font-medium">{member.deals}</td>
											<td className="px-4 py-3.5 text-sm text-right text-[var(--color-text-primary)] font-medium">{formatCurrency(member.revenue, true)}</td>
											<td className="px-4 py-3.5 text-right">
												<span className="text-sm font-medium text-[var(--color-success)]">{member.conversionRate}%</span>
											</td>
											<td className="px-4 py-3.5 text-right">
												<div className="inline-flex items-center gap-1">
													<div
														className="w-16 h-1.5 bg-[var(--color-border)] rounded-full overflow-hidden"
													>
														<div
															className="h-full rounded-full"
															style={{
																width: `${member.activityScore}%`,
																backgroundColor: member.activityScore > 85 ? "#22c55e" : member.activityScore > 70 ? "#f59e0b" : "#ef4444",
															}}
														/>
													</div>
													<span className="text-xs text-[var(--color-text-muted)]">{member.activityScore}</span>
												</div>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</Card>
				</div>
			</div>
		</AppShell>
	);
}
