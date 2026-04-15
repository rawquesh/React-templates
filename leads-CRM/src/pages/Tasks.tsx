import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Plus, CheckCircle, Clock, AlertCircle, Calendar, User, MoreHorizontal } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Modal } from "@/components/ui/Modal";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { tasks, teamMembers } from "@/data/mockData";
import { formatDate, isOverdue } from "@/utils/formatters";

export function TasksPage() {
	const [tab, setTab] = useState<"pending" | "completed" | "all">("pending");
	const [showAddModal, setShowAddModal] = useState(false);
	const [priorityFilter, setPriorityFilter] = useState("");

	const filtered = useMemo(() => {
		return tasks.filter((t) => {
			if (tab === "pending" && t.status !== "pending") return false;
			if (tab === "completed" && t.status !== "completed") return false;
			if (priorityFilter && t.priority !== priorityFilter) return false;
			return true;
		}).sort((a, b) => {
			const aOverdue = a.status === "pending" && isOverdue(a.dueDate);
			const bOverdue = b.status === "pending" && isOverdue(b.dueDate);
			if (aOverdue && !bOverdue) return -1;
			if (!aOverdue && bOverdue) return 1;
			return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
		});
	}, [tab, priorityFilter]);

	const overdueTasks = filtered.filter((t) => t.status === "pending" && isOverdue(t.dueDate));
	const todayTasks = filtered.filter((t) => {
		if (t.status !== "pending") return false;
		const due = new Date(t.dueDate).toDateString();
		const now = new Date().toDateString();
		return due === now;
	});
	const upcomingTasks = filtered.filter((t) => {
		if (t.status !== "pending") return false;
		const due = new Date(t.dueDate);
		const now = new Date();
		now.setHours(0, 0, 0, 0);
		const tomorrow = new Date(now);
		tomorrow.setDate(tomorrow.getDate() + 1);
		return due >= tomorrow;
	});

	const priorityColors: Record<string, string> = {
		urgent: "#ef4444", high: "#f59e0b", medium: "#3b82f6", low: "#94a3b8",
	};
	const priorityBadge: Record<string, "danger" | "warning" | "primary" | "muted"> = {
		urgent: "danger", high: "warning", medium: "primary", low: "muted",
	};

	const tabs = [
		{ id: "pending" as const, label: "Pending", count: tasks.filter((t) => t.status === "pending").length },
		{ id: "completed" as const, label: "Completed", count: tasks.filter((t) => t.status === "completed").length },
		{ id: "all" as const, label: "All Tasks", count: tasks.length },
	];

	return (
		<AppShell>
			<div className="min-h-screen">
				<PageHeader
					title="Tasks & Follow-ups"
					subtitle={`${tasks.filter((t) => t.status === "pending").length} pending tasks`}
					breadcrumbs={[{ label: "Tasks" }]}
					actions={<Button icon={<Plus size={16} />} onClick={() => setShowAddModal(true)}>Add Task</Button>}
				/>

				<div className="p-6 lg:p-8 space-y-6">
					{/* Tabs */}
					<div className="flex items-center gap-1 p-1 bg-[var(--color-bg-tertiary)] rounded-xl w-fit">
						{tabs.map((t) => (
							<button
								key={t.id}
								onClick={() => setTab(t.id)}
								className={[
									"flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200",
									tab === t.id
										? "bg-[var(--color-surface)] text-[var(--color-text-primary)] shadow-sm"
										: "text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]",
								].join(" ")}
							>
								{t.label}
								<span className={[
									"text-xs px-1.5 py-0.5 rounded-full",
									tab === t.id ? "bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)]" : "bg-[var(--color-surface)] text-[var(--color-text-muted)]",
								].join(" ")}>
									{t.count}
								</span>
							</button>
						))}
					</div>

					{/* Filters */}
					<Card padding="sm">
						<div className="flex flex-wrap items-center gap-3">
							<span className="text-sm text-[var(--color-text-muted)]">Filter:</span>
							<select
								value={priorityFilter}
								onChange={(e) => setPriorityFilter(e.target.value)}
								className="h-9 px-3 text-sm rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] cursor-pointer"
							>
								<option value="">All Priority</option>
								<option value="urgent">Urgent</option>
								<option value="high">High</option>
								<option value="medium">Medium</option>
								<option value="low">Low</option>
							</select>
						</div>
					</Card>

					{tab === "pending" && overdueTasks.length > 0 && (
						<div>
							<div className="flex items-center gap-2 mb-3">
								<AlertCircle size={14} className="text-[var(--color-danger)]" />
								<h3 className="text-sm font-semibold text-[var(--color-danger)]">Overdue ({overdueTasks.length})</h3>
							</div>
							<div className="space-y-2 mb-6">
								{overdueTasks.map((task) => (
									<TaskRow key={task.id} task={task} priorityColors={priorityColors} priorityBadge={priorityBadge} />
								))}
							</div>
						</div>
					)}

					{tab === "pending" && todayTasks.length > 0 && (
						<div>
							<div className="flex items-center gap-2 mb-3">
								<Clock size={14} className="text-[var(--color-primary)]" />
								<h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Today ({todayTasks.length})</h3>
							</div>
							<div className="space-y-2 mb-6">
								{todayTasks.map((task) => (
									<TaskRow key={task.id} task={task} priorityColors={priorityColors} priorityBadge={priorityBadge} />
								))}
							</div>
						</div>
					)}

					<div>
						<h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-3">
							{tab === "completed" ? "Completed Tasks" : "Upcoming"}
						</h3>
						<div className="space-y-2">
							{filtered.map((task) => (
								<TaskRow key={task.id} task={task} priorityColors={priorityColors} priorityBadge={priorityBadge} />
							))}
						</div>
					</div>
				</div>
			</div>

			<Modal
				isOpen={showAddModal}
				onClose={() => setShowAddModal(false)}
				title="Create Task"
				footer={<><Button variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button><Button onClick={() => setShowAddModal(false)}>Create Task</Button></>}
			>
				<div className="space-y-4">
					<Input label="Task Title" placeholder="What needs to be done?" />
					<Textarea label="Description" placeholder="Add more details..." rows={3} />
					<div className="grid grid-cols-2 gap-4">
						<Select label="Assigned To" options={[{ value: "", label: "Select..." }, ...teamMembers.map((m) => ({ value: m.id, label: m.name }))]} />
						<Select label="Priority" options={[{ value: "", label: "Select..." }, { value: "urgent", label: "Urgent" }, { value: "high", label: "High" }, { value: "medium", label: "Medium" }, { value: "low", label: "Low" }]} />
					</div>
					<div className="grid grid-cols-2 gap-4">
						<Input label="Due Date" type="date" />
						<Select label="Type" options={[{ value: "task", label: "Task" }, { value: "follow-up", label: "Follow-up" }, { value: "meeting", label: "Meeting" }]} />
					</div>
				</div>
			</Modal>
		</AppShell>
	);
}

function TaskRow({
	task,
	priorityColors,
	priorityBadge,
}: {
	task: (typeof tasks)[0];
	priorityColors: Record<string, string>;
	priorityBadge: Record<string, "danger" | "warning" | "primary" | "muted">;
}) {
	const done = task.status === "completed";
	return (
		<Card padding="sm">
			<div className="flex items-center gap-3">
				<div
					className="w-1.5 h-10 rounded-full flex-shrink-0"
					style={{ backgroundColor: priorityColors[task.priority] }}
				/>
				<div className="flex-1 min-w-0">
					<p className={["text-sm font-medium", done ? "line-through text-[var(--color-text-muted)]" : "text-[var(--color-text-primary)]"].join(" ")}>
						{task.title}
					</p>
					<p className="text-xs text-[var(--color-text-muted)] mt-0.5">{task.description}</p>
				</div>
				<div className="flex items-center gap-3 flex-shrink-0">
					<Badge variant={priorityBadge[task.priority]} size="sm">{task.priority}</Badge>
					<span className="text-xs text-[var(--color-text-muted)]">{formatDate(task.dueDate)}</span>
					<Avatar name={task.assignedTo.name} size="xs" color={task.assignedTo.color} />
					<button className="p-1 rounded-lg hover:bg-[var(--color-bg-tertiary)] transition-colors">
						<MoreHorizontal size={14} className="text-[var(--color-text-muted)]" />
					</button>
				</div>
			</div>
		</Card>
	);
}
