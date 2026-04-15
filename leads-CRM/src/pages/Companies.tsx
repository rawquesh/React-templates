import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Users, MoreHorizontal } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { Pagination } from "@/components/ui/Table";
import { Modal } from "@/components/ui/Modal";
import { Input, Select } from "@/components/ui/Input";
import { companies, teamMembers } from "@/data/mockData";
import { formatCurrency, formatRelativeDate } from "@/utils/formatters";
import { industries } from "@/config/theme";

export function CompaniesPage() {
	const [query, setQuery] = useState("");
	const [page, setPage] = useState(1);
	const [showAddModal, setShowAddModal] = useState(false);
	const perPage = 6;

	const filtered = useMemo(() => {
		return companies.filter((c) => {
			return !query || c.name.toLowerCase().includes(query.toLowerCase()) || c.industry.toLowerCase().includes(query.toLowerCase());
		});
	}, [query]);

	const totalPages = Math.ceil(filtered.length / perPage);
	const paged = filtered.slice((page - 1) * perPage, page * perPage);

	const healthColors: Record<string, string> = {
		healthy: "#22c55e", "at-risk": "#f59e0b", inactive: "#94a3b8",
	};

	return (
		<AppShell>
			<div className="min-h-screen">
				<PageHeader
					title="Companies"
					subtitle={`${filtered.length} companies tracked`}
					breadcrumbs={[{ label: "Companies" }]}
					actions={<Button icon={<Plus size={16} />} onClick={() => setShowAddModal(true)}>Add Company</Button>}
				/>

				<div className="p-6 lg:p-8 space-y-6">
					{/* Search */}
					<Card padding="sm">
						<div className="relative max-w-md">
							<Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-(--color-text-muted)" />
							<input
								type="text"
								placeholder="Search companies..."
								value={query}
								onChange={(e) => { setQuery(e.target.value); setPage(1); }}
								className="w-full h-9 pl-9 pr-4 text-sm rounded-lg border border-(--color-border) bg-(--color-bg) text-(--color-text-primary) placeholder:text-(--color-text-muted) focus:outline-none focus:ring-2 focus:ring-(--color-primary) transition-all"
							/>
						</div>
					</Card>

					{/* Company Grid */}
					<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
						{paged.map((company, i) => (
							<motion.div
								key={company.id}
								initial={{ opacity: 0, y: 12 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: i * 0.05 }}
							>
								<Card hoverable className="h-full">
									<div className="flex items-start justify-between mb-4">
										<div className="flex items-center gap-3">
											<div
												className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold"
												style={{ backgroundColor: "#3b82f615", color: "#3b82f6" }}
											>
												{company.name.slice(0, 2).toUpperCase()}
											</div>
											<div>
												<p className="text-sm font-semibold text-(--color-text-primary)">{company.name}</p>
												<p className="text-xs text-(--color-text-muted)">{company.industry}</p>
											</div>
										</div>
										<div className="flex items-center gap-1.5">
											<div className="w-2 h-2 rounded-full" style={{ backgroundColor: healthColors[company.health] }} />
											<span className="text-xs text-(--color-text-muted) capitalize">{company.health}</span>
										</div>
									</div>

									<div className="grid grid-cols-2 gap-3 mb-4">
										<div className="p-3 rounded-xl bg-(--color-bg)">
											<p className="text-[10px] text-(--color-text-muted) mb-0.5">Est. Value</p>
											<p className="text-sm font-bold text-(--color-text-primary)">
												{company.estimatedValue > 0 ? formatCurrency(company.estimatedValue, true) : "—"}
											</p>
										</div>
										<div className="p-3 rounded-xl bg-(--color-bg)">
											<p className="text-[10px] text-(--color-text-muted) mb-0.5">Open Deals</p>
											<p className="text-sm font-bold text-(--color-text-primary)">{company.openDeals}</p>
										</div>
									</div>

									<div className="flex items-center justify-between mb-4">
										<div className="flex items-center gap-2">
											<Avatar name={company.owner?.name ?? ""} size="xs" color={company.owner?.color ?? "#6b7280"} />
											<span className="text-xs text-(--color-text-muted)">{company.owner?.name?.split(" ")[0] ?? ""}</span>
										</div>
										<div className="flex items-center gap-2">
											<Users size={11} className="text-(--color-text-muted)" />
											<span className="text-xs text-(--color-text-muted)">{company.size} employees</span>
										</div>
									</div>

									<div className="flex items-center justify-between pt-3 border-t border-(--color-border-subtle)">
										<span className="text-xs text-(--color-text-muted)">
											{company.linkedContacts} contacts · Last {formatRelativeDate(company.lastInteraction)}
										</span>
										<button className="p-1 rounded-lg hover:bg-(--color-bg-tertiary) transition-colors">
											<MoreHorizontal size={14} className="text-(--color-text-muted)" />
										</button>
									</div>
								</Card>
							</motion.div>
						))}
					</div>

					{totalPages > 1 && (
						<div className="flex justify-center">
							<Pagination current={page} total={totalPages} onPageChange={setPage} />
						</div>
					)}
				</div>
			</div>

			{/* Add Company Modal */}
			<Modal
				isOpen={showAddModal}
				onClose={() => setShowAddModal(false)}
				title="Add New Company"
				size="lg"
				footer={
					<>
						<Button variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
						<Button onClick={() => setShowAddModal(false)}>Add Company</Button>
					</>
				}
			>
				<div className="space-y-4">
					<div className="grid grid-cols-2 gap-4">
						<Input label="Company Name" placeholder="Acme Corp" />
						<Select label="Industry" options={[{ value: "", label: "Select industry" }, ...industries.map((i) => ({ value: i, label: i }))]} />
					</div>
					<div className="grid grid-cols-2 gap-4">
						<Input label="Website" placeholder="acmecorp.com" />
						<Select label="Company Size" options={[{ value: "", label: "Select size" }, { value: "1-10", label: "1-10 employees" }, { value: "11-50", label: "11-50 employees" }, { value: "51-200", label: "51-200 employees" }, { value: "201-500", label: "201-500 employees" }, { value: "501-1000", label: "501-1000 employees" }, { value: "1000+", label: "1000+ employees" }]} />
					</div>
					<div className="grid grid-cols-2 gap-4">
						<Select label="Owner" options={[{ value: "", label: "Select owner" }, ...teamMembers.map((m) => ({ value: m.id, label: m.name }))]} />
						<Input label="Address" placeholder="123 Main St, City, State" />
					</div>
					<Input label="LinkedIn URL" placeholder="linkedin.com/company/acme-corp" />
					<Input label="Notes" placeholder="Add any relevant notes about this company..." />
				</div>
			</Modal>
		</AppShell>
	);
}
