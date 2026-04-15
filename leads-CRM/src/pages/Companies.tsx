import { useState, useMemo } from "react";
import { Plus, Search, Building2, Users, DollarSign, Calendar, MoreHorizontal, Globe } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Pagination } from "@/components/ui/Table";
import { companies } from "@/data/mockData";
import { formatCurrency, formatDate, formatRelativeDate } from "@/utils/formatters";

export function CompaniesPage() {
	const [query, setQuery] = useState("");
	const [page, setPage] = useState(1);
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
					actions={<Button icon={<Plus size={16} />}>Add Company</Button>}
				/>

				<div className="p-6 lg:p-8 space-y-6">
					{/* Search */}
					<Card padding="sm">
						<div className="relative max-w-md">
							<Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
							<input
								type="text"
								placeholder="Search companies..."
								value={query}
								onChange={(e) => { setQuery(e.target.value); setPage(1); }}
								className="w-full h-9 pl-9 pr-4 text-sm rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all"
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
												<p className="text-sm font-semibold text-[var(--color-text-primary)]">{company.name}</p>
												<p className="text-xs text-[var(--color-text-muted)]">{company.industry}</p>
											</div>
										</div>
										<div className="flex items-center gap-1.5">
											<div className="w-2 h-2 rounded-full" style={{ backgroundColor: healthColors[company.health] }} />
											<span className="text-xs text-[var(--color-text-muted)] capitalize">{company.health}</span>
										</div>
									</div>

									<div className="grid grid-cols-2 gap-3 mb-4">
										<div className="p-3 rounded-xl bg-[var(--color-bg)]">
											<p className="text-[10px] text-[var(--color-text-muted)] mb-0.5">Est. Value</p>
											<p className="text-sm font-bold text-[var(--color-text-primary)]">
												{company.estimatedValue > 0 ? formatCurrency(company.estimatedValue, true) : "—"}
											</p>
										</div>
										<div className="p-3 rounded-xl bg-[var(--color-bg)]">
											<p className="text-[10px] text-[var(--color-text-muted)] mb-0.5">Open Deals</p>
											<p className="text-sm font-bold text-[var(--color-text-primary)]">{company.openDeals}</p>
										</div>
									</div>

									<div className="flex items-center justify-between mb-4">
										<div className="flex items-center gap-2">
											<Avatar name={company.owner.name} size="xs" color={company.owner.color} />
											<span className="text-xs text-[var(--color-text-muted)]">{company.owner.name.split(" ")[0]}</span>
										</div>
										<div className="flex items-center gap-2">
											<Users size={11} className="text-[var(--color-text-muted)]" />
											<span className="text-xs text-[var(--color-text-muted)]">{company.size} employees</span>
										</div>
									</div>

									<div className="flex items-center justify-between pt-3 border-t border-[var(--color-border-subtle)]">
										<span className="text-xs text-[var(--color-text-muted)]">
											{company.linkedContacts} contacts · Last {formatRelativeDate(company.lastInteraction)}
										</span>
										<button className="p-1 rounded-lg hover:bg-[var(--color-bg-tertiary)] transition-colors">
											<MoreHorizontal size={14} className="text-[var(--color-text-muted)]" />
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
		</AppShell>
	);
}
