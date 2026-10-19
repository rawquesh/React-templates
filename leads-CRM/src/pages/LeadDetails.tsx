import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
	ArrowLeft,
	Mail,
	Phone,
	Building2,
	Calendar,
	Edit2,
	Plus,
	MessageSquare,
	ChevronRight,
	
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Drawer } from "@/components/ui/Drawer";
import { leads, activities, tasks, meetings, contacts } from "@/data/mockData";
import { leadStatuses } from "@/config/theme";
import { formatCurrency, formatDate, formatRelativeDate } from "@/utils/formatters";

export function LeadDetailsPage() {
	const { id } = useParams();
	const navigate = useNavigate();
	const [activeTab, setActiveTab] = useState("overview");
	const [showEditDrawer, setShowEditDrawer] = useState(false);

	const lead = leads.find((l) => l.id === id);
	const contact = lead?.contactId ? contacts.find((c) => c.id === lead.contactId) : null;
	const leadActivities = activities.filter((a) => a.relatedLead === id).slice(0, 8);
	const leadTasks = tasks.filter((t) => t.relatedLead === id).slice(0, 5);
	const leadMeetings = meetings.filter((m) => m.lead?.id === id).slice(0, 4);

	if (!lead) {
		return (
			<AppShell>
				<div className="flex items-center justify-center h-96">
					<div className="text-center">
						<p className="text-lg font-semibold text-(--color-text-primary)">Lead not found</p>
						<Button variant="ghost" onClick={() => navigate("/leads")} className="mt-4">Back to Leads</Button>
					</div>
				</div>
			</AppShell>
		);
	}

	const status = leadStatuses.find((s) => s.value === lead.status);
	const variantMap: Record<string, "primary" | "success" | "warning" | "danger" | "info" | "purple" | "orange"> = {
		new: "info", contacted: "primary", qualified: "warning", proposal: "purple",
		negotiation: "orange", won: "success", lost: "danger",
	};

	const priorityColors: Record<string, string> = {
		high: "#f59e0b", medium: "#3b82f6", low: "#94a3b8",
	};

	const typeColors: Record<string, string> = {
		email: "#3b82f6", call: "#10b981", meeting: "#8b5cf6",
		note: "#f59e0b", deal_won: "#22c55e", deal_lost: "#ef4444",
		task: "#06b6d4", status_change: "#6366f1",
	};

	const tabs = [
		{ id: "overview", label: "Overview" },
		{ id: "activities", label: "Activities" },
		{ id: "tasks", label: "Tasks" },
		{ id: "meetings", label: "Meetings" },
	];

	return (
		<AppShell>
			<div className="min-h-screen">
				{/* Header */}
				<div
					className="px-6 lg:px-8 pt-6 pb-4"
					style={{ borderBottom: "1px solid var(--color-border)" }}
				>
					<div className="flex items-center gap-2 mb-4">
						<button
							onClick={() => navigate("/leads")}
							className="p-1.5 rounded-lg hover:bg-(--color-bg-tertiary) transition-colors"
						>
							<ArrowLeft size={18} className="text-(--color-text-secondary)" />
						</button>
						<div className="flex items-center gap-1.5 text-sm text-(--color-text-muted)">
							<span>Leads</span>
							<ChevronRight size={12} />
							<span className="text-(--color-text-primary)">{lead.name}</span>
						</div>
					</div>

					<div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
						<div className="flex items-center gap-4">
							<Avatar name={lead.name} size="lg" color="#3b82f6" />
							<div>
								<div className="flex items-center gap-3">
									<h1 className="text-xl font-bold text-(--color-text-primary)">{lead.name}</h1>
									<Badge variant={variantMap[lead.status] ?? "default"}>{status?.label}</Badge>
								</div>
								<div className="flex flex-wrap items-center gap-4 mt-2">
									<span className="flex items-center gap-1.5 text-sm text-(--color-text-secondary)">
										<Mail size={13} /> {lead.email}
									</span>
									<span className="flex items-center gap-1.5 text-sm text-(--color-text-secondary)">
										<Phone size={13} /> {lead.phone}
									</span>
									{lead.company && (
										<span className="flex items-center gap-1.5 text-sm text-(--color-text-secondary)">
											<Building2 size={13} /> {lead.company}
										</span>
									)}
								</div>
								<div className="flex items-center gap-2 mt-2">
									{lead.tags.map((tag) => (
										<Badge key={tag} variant="muted" size="xs">{tag}</Badge>
									))}
								</div>
							</div>
						</div>

						<div className="flex items-center gap-2">
							<Button variant="outline" size="sm" icon={<Edit2 size={14} />} onClick={() => setShowEditDrawer(true)}>
								Edit
							</Button>
							<Button size="sm" icon={<Plus size={14} />}>
								Convert to Deal
							</Button>
						</div>
					</div>

					{/* Tab navigation */}
					<div className="flex items-center gap-1 mt-5 p-1 bg-(--color-bg-tertiary) rounded-xl w-fit">
						{tabs.map((tab) => (
							<button
								key={tab.id}
								onClick={() => setActiveTab(tab.id)}
								className={[
									"px-4 py-1.5 text-sm font-medium rounded-lg transition-all duration-200",
									activeTab === tab.id
										? "bg-(--color-surface) text-(--color-text-primary) shadow-sm"
										: "text-(--color-text-muted) hover:text-(--color-text-secondary)",
								].join(" ")}
							>
								{tab.label}
							</button>
						))}
					</div>
				</div>

				<div className="p-6 lg:p-8">
					<div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
						{/* Left column — main info */}
						<div className="xl:col-span-2 space-y-6">
							{/* Overview Tab */}
							{activeTab === "overview" && (
								<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
									{/* Lead score & stats */}
									<Card>
										<h3 className="text-sm font-semibold text-(--color-text-primary) mb-4">Lead Information</h3>
										<div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
											<div className="p-4 rounded-xl bg-(--color-bg)">
												<div className="flex items-center gap-2 mb-2">
													<div className="w-2 h-2 rounded-full" style={{ backgroundColor: priorityColors[lead.priority] }} />
													<span className="text-xs text-(--color-text-muted)">Priority</span>
												</div>
												<p className="text-lg font-bold text-(--color-text-primary) capitalize">{lead.priority}</p>
											</div>
											<div className="p-4 rounded-xl bg-(--color-bg)">
												<span className="text-xs text-(--color-text-muted)">Lead Score</span>
												<div className="flex items-center gap-2 mt-1">
													<p className="text-lg font-bold text-(--color-text-primary)">{lead.score}</p>
													<span className="text-xs text-(--color-text-muted)">/100</span>
												</div>
												<div className="w-full h-1.5 bg-(--color-border) rounded-full mt-2 overflow-hidden">
													<div
														className="h-full rounded-full"
														style={{ width: `${lead.score}%`, backgroundColor: lead.score > 75 ? "#22c55e" : lead.score > 50 ? "#f59e0b" : "#ef4444" }}
													/>
												</div>
											</div>
											<div className="p-4 rounded-xl bg-(--color-bg)">
												<span className="text-xs text-(--color-text-muted)">Est. Value</span>
												<p className="text-lg font-bold text-(--color-text-primary) mt-1">
													{formatCurrency(lead.estimatedValue, true)}
												</p>
											</div>
											<div className="p-4 rounded-xl bg-(--color-bg)">
												<span className="text-xs text-(--color-text-muted)">Source</span>
												<p className="text-sm font-medium text-(--color-text-primary) mt-1">{lead.source}</p>
											</div>
										</div>
									</Card>

									{/* Primary Contact */}
									{contact && (
										<Card>
											<h3 className="text-sm font-semibold text-(--color-text-primary) mb-3">Primary Contact</h3>
											<div className="flex items-center gap-4">
												<div
													className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
													style={{ backgroundColor: "var(--color-primary-soft)", color: "var(--color-primary)" }}
												>
													{contact.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
												</div>
												<div className="min-w-0">
													<p className="text-sm font-medium text-(--color-text-primary)">{contact.name}</p>
													<p className="text-xs text-(--color-text-muted)">{contact.role}</p>
													<p className="text-xs text-(--color-text-muted) truncate">{contact.email} · {contact.phone}</p>
												</div>
											</div>
										</Card>
									)}

									{/* Notes */}
									<Card>
										<h3 className="text-sm font-semibold text-(--color-text-primary) mb-3">Notes</h3>
										<p className="text-sm text-(--color-text-secondary) leading-relaxed">
											{lead.notes}
										</p>
									</Card>

									{/* Timeline */}
									<Card>
										<h3 className="text-sm font-semibold text-(--color-text-primary) mb-4">Activity Timeline</h3>
										<div className="space-y-4">
											{leadActivities.map((activity) => (
												<div key={activity.id} className="flex gap-4">
													<div
														className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
														style={{ backgroundColor: `${typeColors[activity.type] ?? "#6b7280"}15` }}
													>
														<div className="w-2 h-2 rounded-full" style={{ backgroundColor: typeColors[activity.type] ?? "#6b7280" }} />
													</div>
													<div className="flex-1 min-w-0">
														<p className="text-sm text-(--color-text-secondary)">
															<strong className="font-medium text-(--color-text-primary)">{activity.user?.name}</strong>{" "}
															{activity.title.replace(`${activity.user?.name} `, "")}
														</p>
														{activity.description && (
															<p className="text-xs text-(--color-text-muted) mt-0.5">{activity.description}</p>
														)}
														<p className="text-xs text-(--color-text-muted) mt-1">{formatRelativeDate(activity.timestamp ?? new Date())}</p>
													</div>
												</div>
											))}
										</div>
									</Card>
								</motion.div>
							)}

							{/* Activities Tab */}
							{activeTab === "activities" && (
								<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
									<Card>
										<div className="space-y-4">
											{leadActivities.map((activity) => (
												<div key={activity.id} className="flex gap-4 pb-4 border-b border-(--color-border-subtle) last:border-0 last:pb-0">
													<div
														className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
														style={{ backgroundColor: `${typeColors[activity.type] ?? "#6b7280"}15` }}
													>
														<div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: typeColors[activity.type] ?? "#6b7280" }} />
													</div>
													<div className="flex-1">
														<p className="text-sm font-medium text-(--color-text-primary)">{activity.title}</p>
														{activity.description && (
															<p className="text-xs text-(--color-text-muted) mt-1">{activity.description}</p>
														)}
														<div className="flex items-center gap-3 mt-2">
															<span className="text-xs text-(--color-text-muted)">{formatDate(activity.timestamp)}</span>
															<span className="text-xs text-(--color-text-muted)">·</span>
															<Avatar name={activity.user?.name} size="xs" color={activity.user.color} />
															<span className="text-xs text-(--color-text-muted)">{activity.user?.name}</span>
														</div>
													</div>
												</div>
											))}
										</div>
									</Card>
								</motion.div>
							)}

							{/* Tasks Tab */}
							{activeTab === "tasks" && (
								<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
									{leadTasks.map((task) => {
										const priorityColors2: Record<string, string> = {
											high: "#f59e0b", medium: "#3b82f6", low: "#94a3b8", urgent: "#ef4444",
										};
										return (
											<Card key={task.id} padding="sm">
												<div className="flex items-center gap-3">
													<div
														className="w-1.5 h-10 rounded-full shrink-0"
														style={{ backgroundColor: priorityColors2[task.priority] }}
													/>
													<div className="flex-1 min-w-0">
														<p className="text-sm font-medium text-(--color-text-primary)">{task.title}</p>
														<p className="text-xs text-(--color-text-muted) mt-0.5">{task.description}</p>
													</div>
													<div className="flex items-center gap-2 shrink-0">
														<Badge
															variant={task.status === "completed" ? "success" : task.priority === "urgent" ? "danger" : task.priority === "high" ? "warning" : "muted"}
															size="sm"
														>
															{task.status}
														</Badge>
														<span className="text-xs text-(--color-text-muted)">{formatDate(task.dueDate)}</span>
													</div>
												</div>
											</Card>
										);
									})}
								</motion.div>
							)}

							{/* Meetings Tab */}
							{activeTab === "meetings" && (
								<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
									{leadMeetings.map((meeting) => (
										<Card key={meeting.id}>
											<div className="flex items-start gap-4">
												<div
													className="w-12 h-12 rounded-xl flex flex-col items-center justify-center shrink-0"
													style={{ backgroundColor: "var(--color-primary-soft)" }}
												>
													<span className="text-[10px] font-semibold uppercase" style={{ color: "var(--color-primary)" }}>
														{new Date(meeting.date).toLocaleDateString("en-US", { month: "short" })}
													</span>
													<span className="text-lg font-bold leading-none" style={{ color: "var(--color-primary)" }}>
														{new Date(meeting.date).getDate()}
													</span>
												</div>
												<div className="flex-1 min-w-0">
													<p className="text-sm font-semibold text-(--color-text-primary)">{meeting.title}</p>
													<p className="text-xs text-(--color-text-muted) mt-1">{meeting.description}</p>
													<div className="flex items-center gap-3 mt-2">
														<span className="text-xs text-(--color-text-secondary)">{meeting.time}</span>
														<span className="text-xs text-(--color-text-muted)">·</span>
														<span className="text-xs text-(--color-text-secondary)">{meeting.duration}</span>
														<span className="text-xs text-(--color-text-muted)">·</span>
														<Badge variant="primary" size="xs">{meeting.type}</Badge>
													</div>
												</div>
											</div>
										</Card>
									))}
								</motion.div>
							)}
						</div>

						{/* Right sidebar */}
						<div className="space-y-6">
							{/* Lead Score Card */}
							<Card>
								<h3 className="text-sm font-semibold text-(--color-text-primary) mb-3">Lead Health</h3>
								<div className="flex items-center gap-4 mb-4">
									<div
										className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold"
										style={{
											backgroundColor: lead.score > 75 ? "#ecfdf5" : lead.score > 50 ? "#fffbeb" : "#fef2f2",
											color: lead.score > 75 ? "#22c55e" : lead.score > 50 ? "#f59e0b" : "#ef4444",
										}}
									>
										{lead.score}
									</div>
									<div>
										<p className="text-sm font-medium text-(--color-text-primary)">
											{lead.score > 75 ? "High Quality" : lead.score > 50 ? "Medium Quality" : "Needs Attention"}
										</p>
										<p className="text-xs text-(--color-text-muted) mt-0.5">
											Based on engagement & fit
										</p>
									</div>
								</div>
								<div className="space-y-3">
									<div className="flex justify-between text-sm">
										<span className="text-(--color-text-muted)">Budget Range</span>
										<span className="font-medium text-(--color-text-primary)">{lead.budget}</span>
									</div>
									<div className="flex justify-between text-sm">
										<span className="text-(--color-text-muted)">Next Follow-up</span>
										<span className="font-medium text-(--color-text-primary)">
											{lead.nextFollowUp ? formatDate(lead.nextFollowUp) : "Not set"}
										</span>
									</div>
									<div className="flex justify-between text-sm">
										<span className="text-(--color-text-muted)">Created</span>
										<span className="font-medium text-(--color-text-primary)">{formatDate(lead.createdAt)}</span>
									</div>
									<div className="flex justify-between text-sm">
										<span className="text-(--color-text-muted)">Last Activity</span>
										<span className="font-medium text-(--color-text-primary)">{formatRelativeDate(lead.lastActivity)}</span>
									</div>
								</div>
							</Card>

							{/* Assigned To */}
							<Card>
								<h3 className="text-sm font-semibold text-(--color-text-primary) mb-3">Assigned To</h3>
								<div className="flex items-center gap-3 p-3 rounded-xl bg-(--color-bg)">
									<Avatar name={lead.assignedTo?.name ?? ""} size="md" color={lead.assignedTo?.color ?? "#6b7280"} />
									<div>
										<p className="text-sm font-medium text-(--color-text-primary)">{lead.assignedTo?.name}</p>
										<p className="text-xs text-(--color-text-muted)">{lead.assignedTo?.role}</p>
									</div>
								</div>
							</Card>

							{/* Quick Actions */}
							<Card>
								<h3 className="text-sm font-semibold text-(--color-text-primary) mb-3">Quick Actions</h3>
								<div className="space-y-2">
									<Button variant="outline" size="sm" className="w-full justify-start" icon={<Mail size={14} />}>
										Send Email
									</Button>
									<Button variant="outline" size="sm" className="w-full justify-start" icon={<Phone size={14} />}>
										Call Lead
									</Button>
									<Button variant="outline" size="sm" className="w-full justify-start" icon={<Calendar size={14} />}>
										Schedule Meeting
									</Button>
									<Button variant="outline" size="sm" className="w-full justify-start" icon={<Plus size={14} />}>
										Add Task
									</Button>
									<Button variant="outline" size="sm" className="w-full justify-start" icon={<MessageSquare size={14} />}>
										Add Note
									</Button>
								</div>
							</Card>
						</div>
					</div>
				</div>
			</div>

			{/* Edit Drawer */}
			<Drawer
				isOpen={showEditDrawer}
				onClose={() => setShowEditDrawer(false)}
				title="Edit Lead"
				width="480px"
				footer={
					<>
						<Button variant="outline" onClick={() => setShowEditDrawer(false)}>Cancel</Button>
						<Button onClick={() => setShowEditDrawer(false)}>Save Changes</Button>
					</>
				}
			>
				<div className="space-y-4">
					<div className="grid grid-cols-2 gap-4">
						<div>
							<label className="text-sm font-medium text-(--color-text-primary) mb-1.5 block">Full Name</label>
							<input
								type="text"
								defaultValue={lead.name}
								className="w-full h-10 px-3 text-sm rounded-xl border border-(--color-border) bg-(--color-surface) text-(--color-text-primary) focus:outline-none focus:ring-2 focus:ring-(--color-primary)"
							/>
						</div>
						<div>
							<label className="text-sm font-medium text-(--color-text-primary) mb-1.5 block">Email</label>
							<input
								type="email"
								defaultValue={lead.email}
								className="w-full h-10 px-3 text-sm rounded-xl border border-(--color-border) bg-(--color-surface) text-(--color-text-primary) focus:outline-none focus:ring-2 focus:ring-(--color-primary)"
							/>
						</div>
					</div>
					<div className="grid grid-cols-2 gap-4">
						<div>
							<label className="text-sm font-medium text-(--color-text-primary) mb-1.5 block">Phone</label>
							<input
								type="text"
								defaultValue={lead.phone}
								className="w-full h-10 px-3 text-sm rounded-xl border border-(--color-border) bg-(--color-surface) text-(--color-text-primary) focus:outline-none focus:ring-2 focus:ring-(--color-primary)"
							/>
						</div>
						<div>
							<label className="text-sm font-medium text-(--color-text-primary) mb-1.5 block">Company</label>
							<input
								type="text"
								defaultValue={lead.company}
								className="w-full h-10 px-3 text-sm rounded-xl border border-(--color-border) bg-(--color-surface) text-(--color-text-primary) focus:outline-none focus:ring-2 focus:ring-(--color-primary)"
							/>
						</div>
					</div>
					<div>
						<label className="text-sm font-medium text-(--color-text-primary) mb-1.5 block">Status</label>
						<select
							defaultValue={lead.status}
							className="w-full h-10 px-3 text-sm rounded-xl border border-(--color-border) bg-(--color-surface) text-(--color-text-primary) focus:outline-none focus:ring-2 focus:ring-(--color-primary)"
						>
							{leadStatuses.map((s) => (
								<option key={s.value} value={s.value}>{s.label}</option>
							))}
						</select>
					</div>
					<div>
						<label className="text-sm font-medium text-(--color-text-primary) mb-1.5 block">Notes</label>
						<textarea
							defaultValue={lead.notes}
							rows={4}
							className="w-full px-3 py-2.5 text-sm rounded-xl border border-(--color-border) bg-(--color-surface) text-(--color-text-primary) focus:outline-none focus:ring-2 focus:ring-(--color-primary)"
						/>
					</div>
				</div>
			</Drawer>
		</AppShell>
	);
}
