import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
	Plus,
	Search,
	Filter,
	MoreHorizontal,
	Download,
	Mail,
	Phone,
	ChevronDown,
	X,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Table, Pagination } from "@/components/ui/Table";
import { Modal } from "@/components/ui/Modal";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { leads, teamMembers } from "@/data/mockData";
import { leadStatuses, leadSources } from "@/config/theme";
import { formatCurrency, formatRelativeDate, formatDate } from "@/utils/formatters";

export function LeadsPage() {
	const navigate = useNavigate();
	const [query, setQuery] = useState("");
	const [statusFilter, setStatusFilter] = useState("");
	const [sourceFilter, setSourceFilter] = useState("");
	const [assignedFilter, setAssignedFilter] = useState("");
	const [priorityFilter, setPriorityFilter] = useState("");
	const [page, setPage] = useState(1);
	const [showAddModal, setShowAddModal] = useState(false);
	const [showFilters, setShowFilters] = useState(false);
	const perPage = 10;

	const filtered = useMemo(() => {
		return leads.filter((lead) => {
			const matchQuery =
				!query ||
				lead.name.toLowerCase().includes(query.toLowerCase()) ||
				lead.company?.toLowerCase().includes(query.toLowerCase()) ||
				lead.email.toLowerCase().includes(query.toLowerCase());
			const matchStatus = !statusFilter || lead.status === statusFilter;
			const matchSource = !sourceFilter || lead.source === sourceFilter;
			const matchAssigned = !assignedFilter || lead.assignedTo.id === assignedFilter;
			const matchPriority = !priorityFilter || lead.priority === priorityFilter;
			return matchQuery && matchStatus && matchSource && matchAssigned && matchPriority;
		});
	}, [query, statusFilter, sourceFilter, assignedFilter, priorityFilter]);

	const totalPages = Math.ceil(filtered.length / perPage);
	const paged = filtered.slice((page - 1) * perPage, page * perPage);

	const activeFiltersCount = [statusFilter, sourceFilter, assignedFilter, priorityFilter].filter(Boolean).length;

	const columns = [
		{
			key: "name",
			label: "Lead",
			render: (lead: (typeof leads)[0]) => (
				<div className="flex items-center gap-3">
					<Avatar name={lead.name} size="sm" color="#3b82f6" />
					<div>
						<p className="text-sm font-medium text-[var(--color-text-primary)]">{lead.name}</p>
						<p className="text-xs text-[var(--color-text-muted)]">{lead.email}</p>
					</div>
				</div>
			),
		},
		{
			key: "company",
			label: "Company",
			render: (lead: (typeof leads)[0]) => (
				<span className="text-sm text-[var(--color-text-secondary)]">{lead.company || "—"}</span>
			),
		},
		{
			key: "source",
			label: "Source",
			render: (lead: (typeof leads)[0]) => (
				<Badge variant="muted" size="sm">{lead.source}</Badge>
			),
		},
		{
			key: "status",
			label: "Status",
			render: (lead: (typeof leads)[0]) => {
				const status = leadStatuses.find((s) => s.value === lead.status);
				const variantMap: Record<string, "primary" | "success" | "warning" | "danger" | "info" | "purple" | "orange" | "default"> = {
					new: "info",
					contacted: "primary",
					qualified: "warning",
					proposal: "purple",
					negotiation: "orange",
					won: "success",
					lost: "danger",
				};
				return <Badge variant={variantMap[lead.status] ?? "default"} size="sm">{status?.label ?? lead.status}</Badge>;
			},
		},
		{
			key: "assignedTo",
			label: "Assigned",
			render: (lead: (typeof leads)[0]) => (
				<Avatar name={lead.assignedTo.name} size="xs" color={lead.assignedTo.color} />
			),
		},
		{
			key: "estimatedValue",
			label: "Value",
			render: (lead: (typeof leads)[0]) => (
				<span className="text-sm font-medium text-[var(--color-text-primary)]">
					{formatCurrency(lead.estimatedValue, true)}
				</span>
			),
		},
		{
			key: "lastActivity",
			label: "Last Activity",
			render: (lead: (typeof leads)[0]) => (
				<span className="text-xs text-[var(--color-text-muted)]">
					{formatRelativeDate(lead.lastActivity)}
				</span>
			),
		},
		{
			key: "priority",
			label: "Priority",
			render: (lead: (typeof leads)[0]) => {
				const colors: Record<string, string> = { high: "#f59e0b", medium: "#3b82f6", low: "#94a3b8" };
				return (
					<div className="flex items-center gap-2">
						<div className="w-2 h-2 rounded-full" style={{ backgroundColor: colors[lead.priority] }} />
						<span className="text-xs text-[var(--color-text-secondary)] capitalize">{lead.priority}</span>
					</div>
				);
			},
		},
		{
			key: "actions",
			label: "",
			render: (lead: (typeof leads)[0]) => (
				<button
					className="p-1.5 rounded-lg hover:bg-[var(--color-bg-tertiary)] transition-colors opacity-0 group-hover:opacity-100"
					onClick={(e) => e.stopPropagation()}
				>
					<MoreHorizontal size={14} className="text-[var(--color-text-muted)]" />
				</button>
			),
		},
	];

	return (
		<AppShell>
			<div className="min-h-screen">
				<PageHeader
					title="Leads"
					subtitle={`${filtered.length} leads in your pipeline`}
					breadcrumbs={[{ label: "Leads" }]}
					actions={
						<Button icon={<Plus size={16} />} onClick={() => setShowAddModal(true)}>
							Add Lead
						</Button>
					}
				/>

				<div className="p-6 lg:p-8 space-y-6">
					{/* Filters Bar */}
					<Card padding="sm">
						<div className="flex flex-wrap items-center gap-3">
							<div className="flex-1 min-w-[200px]">
								<div className="relative">
									<Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
									<input
										type="text"
										placeholder="Search leads by name, company, email..."
										value={query}
										onChange={(e) => { setQuery(e.target.value); setPage(1); }}
										className="w-full h-9 pl-9 pr-4 text-sm rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all"
									/>
								</div>
							</div>

							<div className="flex items-center gap-2 flex-wrap">
								<select
									value={statusFilter}
									onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
									className="h-9 px-3 text-sm rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] cursor-pointer"
								>
									<option value="">All Status</option>
									{leadStatuses.map((s) => (
										<option key={s.value} value={s.value}>{s.label}</option>
									))}
								</select>

								<select
									value={sourceFilter}
									onChange={(e) => { setSourceFilter(e.target.value); setPage(1); }}
									className="h-9 px-3 text-sm rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] cursor-pointer"
								>
									<option value="">All Sources</option>
									{leadSources.map((s) => (
										<option key={s} value={s}>{s}</option>
									))}
								</select>

								<select
									value={assignedFilter}
									onChange={(e) => { setAssignedFilter(e.target.value); setPage(1); }}
									className="h-9 px-3 text-sm rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] cursor-pointer"
								>
									<option value="">All Assignees</option>
									{teamMembers.map((m) => (
										<option key={m.id} value={m.id}>{m.name}</option>
									))}
								</select>

								<select
									value={priorityFilter}
									onChange={(e) => { setPriorityFilter(e.target.value); setPage(1); }}
									className="h-9 px-3 text-sm rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] cursor-pointer"
								>
									<option value="">All Priority</option>
									<option value="high">High</option>
									<option value="medium">Medium</option>
									<option value="low">Low</option>
								</select>

								{activeFiltersCount > 0 && (
									<button
										onClick={() => {
											setStatusFilter(""); setSourceFilter(""); setAssignedFilter(""); setPriorityFilter("");
											setPage(1);
										}}
										className="h-9 px-3 text-sm rounded-lg border border-[var(--color-border)] text-[var(--color-danger)] hover:bg-[var(--color-danger-soft)] transition-colors flex items-center gap-1.5"
									>
										<X size={12} /> Clear ({activeFiltersCount})
									</button>
								)}

								<Button variant="outline" size="sm" icon={<Download size={14} />}>
									Export
								</Button>
							</div>
						</div>
					</Card>

					{/* Table */}
					<Card padding="none">
						<div className="overflow-x-auto group">
							<table className="w-full">
								<thead>
									<tr className="border-b border-[var(--color-border)]">
										{columns.map((col) => (
											<th
												key={col.key}
												className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]"
											>
												{col.label}
											</th>
										))}
									</tr>
								</thead>
								<tbody>
									{paged.map((lead, index) => {
										const status = leadStatuses.find((s) => s.value === lead.status);
										const variantMap: Record<string, "primary" | "success" | "warning" | "danger" | "info" | "purple" | "orange" | "default"> = {
											new: "info",
											contacted: "primary",
											qualified: "warning",
											proposal: "purple",
											negotiation: "orange",
											won: "success",
											lost: "danger",
										};
										const priorityColors: Record<string, string> = { high: "#f59e0b", medium: "#3b82f6", low: "#94a3b8" };

										return (
											<tr
												key={lead.id}
												className={[
													"border-b border-[var(--color-border-subtle)] transition-colors cursor-pointer hover:bg-[var(--color-bg-tertiary)]/50",
													index % 2 === 0 ? "bg-[var(--color-surface)]" : "bg-[var(--color-bg)]",
												].join(" ")}
												onClick={() => navigate(`/leads/${lead.id}`)}
											>
												<td className="px-4 py-3.5">
													<div className="flex items-center gap-3">
														<Avatar name={lead.name} size="sm" color="#3b82f6" />
														<div>
															<p className="text-sm font-medium text-[var(--color-text-primary)]">{lead.name}</p>
															<p className="text-xs text-[var(--color-text-muted)]">{lead.email}</p>
														</div>
													</div>
												</td>
												<td className="px-4 py-3.5 text-sm text-[var(--color-text-secondary)]">{lead.company || "—"}</td>
												<td className="px-4 py-3.5"><Badge variant="muted" size="sm">{lead.source}</Badge></td>
												<td className="px-4 py-3.5">
													<Badge variant={variantMap[lead.status] ?? "default"} size="sm">{status?.label ?? lead.status}</Badge>
												</td>
												<td className="px-4 py-3.5">
													<Avatar name={lead.assignedTo.name} size="xs" color={lead.assignedTo.color} />
												</td>
												<td className="px-4 py-3.5 text-sm font-medium text-[var(--color-text-primary)]">{formatCurrency(lead.estimatedValue, true)}</td>
												<td className="px-4 py-3.5 text-xs text-[var(--color-text-muted)]">{formatRelativeDate(lead.lastActivity)}</td>
												<td className="px-4 py-3.5">
													<div className="flex items-center gap-2">
														<div className="w-2 h-2 rounded-full" style={{ backgroundColor: priorityColors[lead.priority] }} />
														<span className="text-xs text-[var(--color-text-secondary)] capitalize">{lead.priority}</span>
													</div>
												</td>
												<td className="px-4 py-3.5">
													<button
														className="p-1.5 rounded-lg hover:bg-[var(--color-bg-tertiary)] transition-colors"
														onClick={(e) => e.stopPropagation()}
													>
														<MoreHorizontal size={14} className="text-[var(--color-text-muted)]" />
													</button>
												</td>
											</tr>
										);
									})}
								</tbody>
							</table>
						</div>

						{totalPages > 1 && (
							<div className="border-t border-[var(--color-border)]">
								<Pagination current={page} total={totalPages} onPageChange={setPage} />
							</div>
						)}
					</Card>
				</div>
			</div>

			{/* Add Lead Modal */}
			<Modal
				isOpen={showAddModal}
				onClose={() => setShowAddModal(false)}
				title="Add New Lead"
				size="lg"
				footer={
					<>
						<Button variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
						<Button onClick={() => setShowAddModal(false)}>Add Lead</Button>
					</>
				}
			>
				<div className="space-y-4">
					<div className="grid grid-cols-2 gap-4">
						<Input label="Full Name" placeholder="John Smith" />
						<Input label="Email" type="email" placeholder="john@company.com" />
					</div>
					<div className="grid grid-cols-2 gap-4">
						<Input label="Phone" placeholder="+1 555 0100" />
						<Input label="Company" placeholder="Company Inc" />
					</div>
					<div className="grid grid-cols-2 gap-4">
						<Select label="Status" options={[{ value: "", label: "Select status" }, ...leadStatuses.map((s) => ({ value: s.value, label: s.label }))]} />
						<Select label="Source" options={[{ value: "", label: "Select source" }, ...leadSources.map((s) => ({ value: s, label: s }))]} />
					</div>
					<div className="grid grid-cols-2 gap-4">
						<Select label="Assigned To" options={[{ value: "", label: "Select assignee" }, ...teamMembers.map((m) => ({ value: m.id, label: m.name }))]} />
						<Select label="Priority" options={[{ value: "", label: "Select priority" }, { value: "high", label: "High" }, { value: "medium", label: "Medium" }, { value: "low", label: "Low" }]} />
					</div>
					<div className="grid grid-cols-2 gap-4">
						<Input label="Estimated Value" placeholder="$50,000" />
						<Input label="Next Follow-up" type="date" />
					</div>
					<Textarea label="Notes" placeholder="Add any relevant notes about this lead..." rows={3} />
				</div>
			</Modal>
		</AppShell>
	);
}
