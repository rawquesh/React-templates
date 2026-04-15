import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Mail, Phone, MoreHorizontal, TrendingUp, Users, Trophy, Calendar } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { teamMembers } from "@/data/mockData";
import { formatCurrency } from "@/utils/formatters";

export function TeamPage() {
	const [selectedMember, setSelectedMember] = useState<string | null>(null);
	const member = selectedMember ? teamMembers.find((m) => m.id === selectedMember) : null;

	return (
		<AppShell>
			<div className="min-h-screen">
				<PageHeader
					title="Team"
					subtitle={`${teamMembers.length} team members`}
					breadcrumbs={[{ label: "Team" }]}
					actions={<Button icon={<Plus size={16} />}>Invite Member</Button>}
				/>

				<div className="p-6 lg:p-8">
					<div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
						{/* Team Grid */}
						<div className="xl:col-span-2">
							<div className="grid grid-cols-1 md:grid-cols-2 gap-5">
								{teamMembers.map((member, i) => (
									<motion.div
										key={member.id}
										initial={{ opacity: 0, y: 12 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ delay: i * 0.07 }}
									>
										<Card
											hoverable
											className={[
												"cursor-pointer transition-all",
												selectedMember === member.id ? "ring-2 ring-[var(--color-primary)]" : "",
											].join(" ")}
											onClick={() => setSelectedMember(member.id === selectedMember ? null : member.id)}
										>
											<div className="flex items-start justify-between mb-4">
												<div className="flex items-center gap-3">
													<div className="relative">
														<Avatar name={member.name} size="lg" color={member.color} />
														<div
															className={[
																"absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-[var(--color-surface)]",
																member.status === "online" ? "bg-[var(--color-success)]" :
																member.status === "away" ? "bg-[var(--color-warning)]" :
																"bg-[var(--color-text-muted)]",
																member.status === "online" ? "animate-pulse" : "",
															].join(" ")}
														/>
													</div>
													<div>
														<p className="text-sm font-semibold text-[var(--color-text-primary)]">{member.name}</p>
														<p className="text-xs text-[var(--color-text-muted)]">{member.role}</p>
													</div>
												</div>
												<button
													className="p-1 rounded-lg hover:bg-[var(--color-bg-tertiary)] transition-colors"
													onClick={(e) => e.stopPropagation()}
												>
													<MoreHorizontal size={14} className="text-[var(--color-text-muted)]" />
												</button>
											</div>

											<div className="grid grid-cols-2 gap-3 mb-4">
												<div className="p-3 rounded-xl bg-[var(--color-bg)]">
													<p className="text-[10px] text-[var(--color-text-muted)]">Leads</p>
													<p className="text-lg font-bold text-[var(--color-text-primary)]">{member.leadsAssigned}</p>
												</div>
												<div className="p-3 rounded-xl bg-[var(--color-bg)]">
													<p className="text-[10px] text-[var(--color-text-muted)]">Closed</p>
													<p className="text-lg font-bold text-[var(--color-success)]">{member.closedDeals}</p>
												</div>
												<div className="p-3 rounded-xl bg-[var(--color-bg)]">
													<p className="text-[10px] text-[var(--color-text-muted)]">Meetings</p>
													<p className="text-lg font-bold text-[var(--color-text-primary)]">{member.meetingsScheduled}</p>
												</div>
												<div className="p-3 rounded-xl bg-[var(--color-bg)]">
													<p className="text-[10px] text-[var(--color-text-muted)]">Score</p>
													<p className="text-lg font-bold" style={{ color: member.color }}>{member.activityScore}</p>
												</div>
											</div>

											<div className="flex items-center gap-2 pt-3 border-t border-[var(--color-border-subtle)]">
												<div
													className="w-2 h-2 rounded-full"
													style={{
														backgroundColor: member.status === "online" ? "#22c55e" : member.status === "away" ? "#f59e0b" : "#94a3b8"
													}}
												/>
												<span className="text-xs text-[var(--color-text-muted)] capitalize">{member.status}</span>
											</div>
										</Card>
									</motion.div>
								))}
							</div>
						</div>

						{/* Member Detail */}
						<div className="xl:col-span-1">
							{member ? (
								<Card>
									<div className="text-center mb-6">
										<Avatar name={member.name} size="xl" color={member.color} />
										<h3 className="text-lg font-bold text-[var(--color-text-primary)] mt-3">{member.name}</h3>
										<p className="text-sm text-[var(--color-text-muted)]">{member.role}</p>
										<div
											className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full text-xs font-medium"
											style={{
												backgroundColor: `${member.color}15`,
												color: member.color,
											}}
										>
											<div
												className="w-1.5 h-1.5 rounded-full"
												style={{
													backgroundColor: member.status === "online" ? "#22c55e" : member.status === "away" ? "#f59e0b" : "#94a3b8"
												}}
											/>
											<span className="capitalize">{member.status}</span>
										</div>
									</div>

									<div className="space-y-3 mb-6">
										<div className="flex items-center gap-3 p-3 rounded-xl bg-[var(--color-bg)]">
											<Mail size={14} className="text-[var(--color-text-muted)]" />
											<span className="text-sm text-[var(--color-text-secondary)]">{member.email}</span>
										</div>
									</div>

									<div className="mb-4">
										<p className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-3">Performance</p>
										<div className="space-y-3">
											{[
												{ label: "Leads Assigned", value: member.leadsAssigned, icon: <Users size={14} />, color: "#3b82f6" },
												{ label: "Deals Closed", value: member.closedDeals, icon: <Trophy size={14} />, color: "#22c55e" },
												{ label: "Meetings", value: member.meetingsScheduled, icon: <Calendar size={14} />, color: "#8b5cf6" },
												{ label: "Activity Score", value: `${member.activityScore}%`, icon: <TrendingUp size={14} />, color: "#f59e0b" },
											].map((item) => (
												<div key={item.label} className="flex items-center justify-between">
													<div className="flex items-center gap-2">
														<span style={{ color: item.color }}>{item.icon}</span>
														<span className="text-sm text-[var(--color-text-secondary)]">{item.label}</span>
													</div>
													<span className="text-sm font-semibold text-[var(--color-text-primary)]">{item.value}</span>
												</div>
											))}
										</div>
									</div>

									<div className="mb-4">
										<p className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-2">About</p>
										<p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{member.bio}</p>
									</div>

									<div className="flex gap-2">
										<Button variant="outline" size="sm" className="flex-1" icon={<Mail size={14} />}>Email</Button>
										<Button size="sm" className="flex-1" icon={<Phone size={14} />}>Call</Button>
									</div>
								</Card>
							) : (
								<Card className="flex flex-col items-center justify-center py-16 text-center">
									<div className="w-14 h-14 rounded-2xl bg-[var(--color-bg-tertiary)] flex items-center justify-center mb-4">
										<Users size={20} className="text-[var(--color-text-muted)]" />
									</div>
									<p className="text-sm font-medium text-[var(--color-text-secondary)]">Select a team member</p>
									<p className="text-xs text-[var(--color-text-muted)] mt-1">Click on a team card to view details</p>
								</Card>
							)}
						</div>
					</div>
				</div>
			</div>
		</AppShell>
	);
}
