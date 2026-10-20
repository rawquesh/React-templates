import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
	Plus,
	Calendar,
	
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { Modal } from "@/components/ui/Modal";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { deals, teamMembers } from "@/data/mockData";
import { dealStages } from "@/config/theme";
import {formatCurrency, formatDate} from "@/utils/formatters";

const stages = [
	{ id: "new", label: "New", color: "#3b82f6" },
	{ id: "contacted", label: "Contacted", color: "#6366f1" },
	{ id: "qualified", label: "Qualified", color: "#f59e0b" },
	{ id: "proposal", label: "Proposal", color: "#8b5cf6" },
	{ id: "negotiation", label: "Negotiation", color: "#f97316" },
	{ id: "won", label: "Won", color: "#22c55e" },
	{ id: "lost", label: "Lost", color: "#ef4444" },
];

export function PipelinePage() {
	const [ownerFilter, setOwnerFilter] = useState("");
	const [minValue, setMinValue] = useState("");
	const [showAddModal, setShowAddModal] = useState(false);

	const filteredDeals = useMemo(() => {
		return deals.filter((deal) => {
			if (ownerFilter && deal.owner.id !== ownerFilter) return false;
			if (minValue && deal.amount < parseInt(minValue)) return false;
			return true;
		});
	}, [ownerFilter, minValue]);

	const dealsByStage = useMemo(() => {
		const map: Record<string, typeof deals> = {};
		stages.forEach((s) => { map[s.id] = []; });
		filteredDeals.forEach((deal) => {
			const bucket = map[deal.stage];
			if (bucket) bucket.push(deal);
		});
		return map;
	}, [filteredDeals]);

	const stats = {
		total: filteredDeals.filter((d) => !["won", "lost"].includes(d.stage)).reduce((s, d) => s + d.amount, 0),
		count: filteredDeals.filter((d) => !["won", "lost"].includes(d.stage)).length,
		won: filteredDeals.filter((d) => d.stage === "won").reduce((s, d) => s + d.amount, 0),
		lost: filteredDeals.filter((d) => d.stage === "lost").reduce((s, d) => s + d.amount, 0),
	};

	const uniqueOwners = [...new Map(deals.map((d) => [d.owner.id, d.owner])).values()];

	return (
		<AppShell>
			<div className="min-h-screen flex flex-col">
				<PageHeader
					title="Pipeline"
					subtitle="Manage your deals across every stage"
					breadcrumbs={[{ label: "Pipeline" }]}
					actions={
						<Button icon={<Plus size={16} />} onClick={() => setShowAddModal(true)}>
							Add Deal
						</Button>
					}
				/>

				{/* Stats Bar */}
				<div
					className="px-6 lg:px-8 py-4 flex flex-wrap items-center gap-4"
					style={{ borderBottom: "1px solid var(--color-border)", backgroundColor: "var(--color-bg-secondary)" }}
				>
					{[
						{ label: "Pipeline Value", value: formatCurrency(stats.total, true), color: "#3b82f6" },
						{ label: "Active Deals", value: stats.count, color: "#6366f1" },
						{ label: "Won (All Time)", value: formatCurrency(stats.won, true), color: "#22c55e" },
						{ label: "Lost (All Time)", value: formatCurrency(stats.lost, true), color: "#ef4444" },
					].map((stat) => (
						<div key={stat.label} className="flex items-center gap-2">
							<div className="w-2 h-2 rounded-full" style={{ backgroundColor: stat.color }} />
							<span className="text-xs text-(--color-text-muted)">{stat.label}:</span>
							<span className="text-sm font-semibold text-(--color-text-primary)">{stat.value}</span>
						</div>
					))}

					<div className="ml-auto flex items-center gap-2">
						<select
							value={ownerFilter}
							onChange={(e) => setOwnerFilter(e.target.value)}
							className="h-8 px-3 text-sm rounded-lg border border-(--color-border) bg-(--color-surface) text-(--color-text-secondary) focus:outline-none focus:ring-2 focus:ring-(--color-primary) cursor-pointer"
						>
							<option value="">All Owners</option>
							{uniqueOwners.map((o) => (
								<option key={o.id} value={o.id}>{o.name}</option>
							))}
						</select>
						<input
							type="number"
							placeholder="Min value $"
							value={minValue}
							onChange={(e) => setMinValue(e.target.value)}
							className="h-8 w-32 px-3 text-sm rounded-lg border border-(--color-border) bg-(--color-surface) text-(--color-text-secondary) focus:outline-none focus:ring-2 focus:ring-(--color-primary)"
						/>
					</div>
				</div>

				{/* Kanban Board */}
				<div className="flex-1 overflow-x-auto p-4 lg:p-6">
					<div className="flex gap-4 min-w-max">
						{stages.map((stage) => {
							const stageDeals = dealsByStage[stage.id] ?? [];
							const stageTotal = stageDeals.reduce((s, d) => s + d.amount, 0);

							return (
								<div
									key={stage.id}
									className="flex flex-col w-72 shrink-0"
								>
									{/* Column Header */}
									<div className="flex items-center justify-between mb-3 px-1">
										<div className="flex items-center gap-2">
											<div
												className="w-2.5 h-2.5 rounded-full"
												style={{ backgroundColor: stage.color }}
											/>
											<h3 className="text-sm font-semibold text-(--color-text-primary)">
												{stage.label}
											</h3>
											<span
												className="text-xs px-1.5 py-0.5 rounded-full font-medium"
												style={{
													backgroundColor: `${stage.color}15`,
													color: stage.color,
												}}
											>
												{stageDeals.length}
											</span>
										</div>
										<span className="text-xs text-(--color-text-muted)">
											{formatCurrency(stageTotal, true)}
										</span>
									</div>

									{/* Cards */}
									<div className="flex-1 space-y-3 min-h-[200px]">
										<AnimatePresence>
											{stageDeals.map((deal, index) => (
												<motion.div
													key={deal.id}
													initial={{ opacity: 0, y: 12 }}
													animate={{ opacity: 1, y: 0 }}
													exit={{ opacity: 0, scale: 0.95 }}
													transition={{ delay: index * 0.05, duration: 0.25 }}
												>
													<DealCard deal={deal} stageColor={stage.color} />
												</motion.div>
											))}
										</AnimatePresence>

										{stageDeals.length === 0 && (
											<div className="flex flex-col items-center justify-center h-32 rounded-xl border-2 border-dashed border-(--color-border) opacity-50">
												<p className="text-xs text-(--color-text-muted)">No deals</p>
											</div>
										)}
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</div>

			{/* Add Deal Modal */}
			<Modal
				isOpen={showAddModal}
				onClose={() => setShowAddModal(false)}
				title="Add New Deal"
				size="lg"
				footer={
					<>
						<Button variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
						<Button onClick={() => setShowAddModal(false)}>Add Deal</Button>
					</>
				}
			>
				<div className="space-y-4">
					<div className="grid grid-cols-2 gap-4">
						<Input label="Deal Title" placeholder="Enterprise SaaS License" />
						<Input label="Company" placeholder="Acme Corp" />
					</div>
					<div className="grid grid-cols-2 gap-4">
						<Input label="Amount" placeholder="$50,000" type="number" />
						<Select label="Stage" options={[{ value: "", label: "Select stage" }, ...dealStages.map((s) => ({ value: s.value, label: s.label }))]} />
					</div>
					<div className="grid grid-cols-2 gap-4">
						<Select label="Owner" options={[{ value: "", label: "Select owner" }, ...teamMembers.map((m) => ({ value: m.id, label: m.name }))]} />
						<Input label="Expected Close Date" type="date" />
					</div>
					<Input label="Next Step" placeholder="Schedule demo call with CTO" />
					<Textarea label="Notes" placeholder="Add any relevant notes about this deal..." rows={3} />
				</div>
			</Modal>
		</AppShell>
	);
}

function DealCard({
	deal,
	stageColor,
}: {
	deal: (typeof deals)[0];
	stageColor: string;
}) {
	const isWon = deal.stage === "won";
	const isLost = deal.stage === "lost";

	return (
		<div
			className={[
				"bg-(--color-surface) border rounded-2xl p-4 cursor-pointer transition-all duration-200",
				"hover:shadow-md hover:-translate-y-0.5",
				"border-(--color-border)",
				isWon ? "opacity-90" : "",
				isLost ? "opacity-60" : "",
			].join(" ")}
		>
			{/* Company & Amount */}
			<div className="flex items-start justify-between gap-2 mb-3">
				<div className="min-w-0">
					<p className="text-sm font-semibold text-(--color-text-primary) leading-tight">
						{deal.title}
					</p>
					<p className="text-xs text-(--color-text-muted) mt-1">{deal.company}</p>
				</div>
				<span
					className="text-sm font-bold whitespace-nowrap px-2 py-0.5 rounded-lg"
					style={{
						color: stageColor,
						backgroundColor: `${stageColor}15`,
					}}
				>
					{formatCurrency(deal.amount, true)}
				</span>
			</div>

			{/* Tags */}
			<div className="flex flex-wrap gap-1 mb-3">
				{deal.tags.slice(0, 2).map((tag) => (
					<span
						key={tag}
						className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
						style={{
							backgroundColor: "var(--color-bg-tertiary)",
							color: "var(--color-text-secondary)",
						}}
					>
						{tag}
					</span>
				))}
			</div>

			{/* Footer */}
			<div className="flex items-center justify-between pt-3 border-t border-(--color-border-subtle)">
				<div className="flex items-center gap-2">
					<Avatar name={deal.owner.name} size="xs" color={deal.owner.color} />
					<span className="text-xs text-(--color-text-muted)">
						{deal.owner.name.split(" ")[0]}
					</span>
				</div>

				<div className="flex items-center gap-2 text-[10px] text-(--color-text-muted)">
					<Calendar size={10} />
					<span>{formatDate(deal.expectedClose)}</span>
				</div>
			</div>

			{/* Next Step */}
			{deal.nextStep && (
				<div className="mt-2.5 px-2.5 py-2 rounded-lg bg-(--color-bg)">
					<p className="text-[10px] text-(--color-text-muted) font-medium mb-0.5">Next Step</p>
					<p className="text-xs text-(--color-text-secondary) leading-tight">{deal.nextStep}</p>
				</div>
			)}
		</div>
	);
}
