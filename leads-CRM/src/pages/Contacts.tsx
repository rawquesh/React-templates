import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Mail, Phone, Building2, MoreHorizontal, Filter } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Drawer } from "@/components/ui/Drawer";
import { Pagination } from "@/components/ui/Table";
import { Modal } from "@/components/ui/Modal";
import { Input, Select } from "@/components/ui/Input";
import { contacts } from "@/data/mockData";
import { leadStatuses, leadSources } from "@/config/theme";
import { formatRelativeDate } from "@/utils/formatters";

export function ContactsPage() {
	const [query, setQuery] = useState("");
	const [statusFilter, setStatusFilter] = useState("");
	const [page, setPage] = useState(1);
	const [selectedContact, setSelectedContact] = useState<string | null>(null);
	const [showAddModal, setShowAddModal] = useState(false);
	const perPage = 10;

	const filtered = useMemo(() => {
		return contacts.filter((c) => {
			const matchQ = !query || c.name.toLowerCase().includes(query.toLowerCase()) || c.company?.name?.toLowerCase().includes(query.toLowerCase()) || c.email.toLowerCase().includes(query.toLowerCase());
			const matchS = !statusFilter || c.leadStatus === statusFilter;
			return matchQ && matchS;
		});
	}, [query, statusFilter]);

	const totalPages = Math.ceil(filtered.length / perPage);
	const paged = filtered.slice((page - 1) * perPage, page * perPage);
	const selected = contacts.find((c) => c.id === selectedContact);

	const statusVariantMap: Record<string, "primary" | "success" | "warning" | "danger" | "info" | "purple" | "orange" | "default"> = {
		new: "info", contacted: "primary", qualified: "warning", proposal: "purple",
		negotiation: "orange", won: "success", lost: "danger",
	};

	return (
		<AppShell>
			<div className="min-h-screen">
				<PageHeader
					title="Contacts"
					subtitle={`${filtered.length} contacts in your CRM`}
					breadcrumbs={[{ label: "Contacts" }]}
					actions={<Button icon={<Plus size={16} />} onClick={() => setShowAddModal(true)}>Add Contact</Button>}
				/>

				<div className="p-6 lg:p-8 space-y-6">
					{/* Filters */}
					<Card padding="sm">
						<div className="flex flex-wrap items-center gap-3">
							<div className="flex-1 min-w-[200px]">
								<div className="relative">
									<Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-(--color-text-muted)" />
									<input
										type="text"
										placeholder="Search contacts..."
										value={query}
										onChange={(e) => { setQuery(e.target.value); setPage(1); }}
										className="w-full h-9 pl-9 pr-4 text-sm rounded-lg border border-(--color-border) bg-(--color-bg) text-(--color-text-primary) placeholder:text-(--color-text-muted) focus:outline-none focus:ring-2 focus:ring-(--color-primary) transition-all"
									/>
								</div>
							</div>
							<select
								value={statusFilter}
								onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
								className="h-9 px-3 text-sm rounded-lg border border-(--color-border) bg-(--color-bg) text-(--color-text-secondary) focus:outline-none focus:ring-2 focus:ring-(--color-primary) cursor-pointer"
							>
								<option value="">All Status</option>
								{leadStatuses.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
							</select>
						</div>
					</Card>

					{/* Contact List */}
					<div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
						<div className="xl:col-span-2">
							<Card padding="none">
								<div className="divide-y divide-(--color-border-subtle)">
									{paged.map((contact, i) => (
										<div
											key={contact.id}
											className={[
												"flex items-center gap-4 p-4 cursor-pointer transition-colors hover:bg-(--color-bg-tertiary)/50",
												selectedContact === contact.id ? "bg-(--color-primary-soft)/30" : "",
											].join(" ")}
											onClick={() => setSelectedContact(contact.id === selectedContact ? null : contact.id)}
										>
											<Avatar name={contact.name} size="md" color={contact.color} />
											<div className="flex-1 min-w-0">
												<div className="flex items-center gap-2">
													<p className="text-sm font-semibold text-(--color-text-primary)">{contact.name}</p>
													<Badge variant={statusVariantMap[contact.leadStatus] ?? "default"} size="xs">
														{leadStatuses.find((s) => s.value === contact.leadStatus)?.label}
													</Badge>
												</div>
												<p className="text-xs text-(--color-text-muted)">{contact.role} · {contact.company?.name}</p>
												<div className="flex items-center gap-3 mt-1.5">
													<span className="text-xs text-(--color-text-muted)">{contact.email}</span>
													<span className="text-xs text-(--color-text-muted)">·</span>
													<span className="text-xs text-(--color-text-muted)">{contact.phone}</span>
												</div>
											</div>
											<div className="hidden sm:flex flex-col items-end gap-1">
												<span className="text-xs text-(--color-text-muted)">Last contact</span>
												<span className="text-xs text-(--color-text-secondary)">{formatRelativeDate(contact.lastContact)}</span>
											</div>
											<button
												className="p-1.5 rounded-lg hover:bg-(--color-bg-tertiary) transition-colors"
												onClick={(e) => e.stopPropagation()}
											>
												<MoreHorizontal size={14} className="text-(--color-text-muted)" />
											</button>
										</div>
									))}
								</div>
								{totalPages > 1 && (
									<div className="border-t border-(--color-border)">
										<Pagination current={page} total={totalPages} onPageChange={setPage} />
									</div>
								)}
							</Card>
						</div>

						{/* Profile Preview */}
						<div className="xl:col-span-1">
							{selected ? (
								<Card>
									<div className="text-center mb-6">
										<Avatar name={selected.name} size="xl" color={selected.color} />
										<h3 className="text-base font-bold text-(--color-text-primary) mt-3">{selected.name}</h3>
										<p className="text-sm text-(--color-text-muted)">{selected.role}</p>
										<p className="text-sm font-medium text-(--color-text-secondary) mt-1">{selected.company?.name}</p>
										<div className="flex items-center gap-1 justify-center mt-2">
											<Badge variant="muted" size="xs">{selected.source}</Badge>
										</div>
									</div>

									<div className="space-y-3 mb-6">
										<div className="flex items-center gap-3 p-3 rounded-xl bg-(--color-bg)">
											<Mail size={14} className="text-(--color-text-muted)" />
											<div>
												<p className="text-xs text-(--color-text-muted)">Email</p>
												<p className="text-sm text-(--color-text-primary)">{selected.email}</p>
											</div>
										</div>
										<div className="flex items-center gap-3 p-3 rounded-xl bg-(--color-bg)">
											<Phone size={14} className="text-(--color-text-muted)" />
											<div>
												<p className="text-xs text-(--color-text-muted)">Phone</p>
												<p className="text-sm text-(--color-text-primary)">{selected.phone}</p>
											</div>
										</div>
									</div>

									<div className="mb-4">
										<p className="text-xs font-semibold text-(--color-text-muted) uppercase tracking-wider mb-2">Tags</p>
										<div className="flex flex-wrap gap-1.5">
											{selected.tags.map((tag) => (
												<Badge key={tag} variant="muted" size="xs">{tag}</Badge>
											))}
										</div>
									</div>

									<div className="mb-4">
										<p className="text-xs font-semibold text-(--color-text-muted) uppercase tracking-wider mb-2">Notes</p>
										<p className="text-sm text-(--color-text-secondary)">{selected.notes}</p>
									</div>

									<div className="flex gap-2">
										<Button variant="outline" size="sm" className="flex-1" icon={<Mail size={14} />}>Email</Button>
										<Button size="sm" className="flex-1" icon={<Phone size={14} />}>Call</Button>
									</div>
								</Card>
							) : (
								<Card className="flex flex-col items-center justify-center py-16 text-center">
									<div className="w-14 h-14 rounded-2xl bg-(--color-bg-tertiary) flex items-center justify-center mb-4">
										<Building2 size={20} className="text-(--color-text-muted)" />
									</div>
									<p className="text-sm font-medium text-(--color-text-secondary)">Select a contact</p>
									<p className="text-xs text-(--color-text-muted) mt-1">Click a contact to view their profile</p>
								</Card>
							)}
						</div>
					</div>
				</div>
			</div>

			{/* Add Contact Modal */}
			<Modal
				isOpen={showAddModal}
				onClose={() => setShowAddModal(false)}
				title="Add New Contact"
				size="lg"
				footer={
					<>
						<Button variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
						<Button onClick={() => setShowAddModal(false)}>Add Contact</Button>
					</>
				}
			>
				<div className="space-y-4">
					<div className="grid grid-cols-2 gap-4">
						<Input label="Full Name" placeholder="Jane Smith" />
						<Input label="Email" type="email" placeholder="jane@company.com" />
					</div>
					<div className="grid grid-cols-2 gap-4">
						<Input label="Phone" placeholder="+1 555 0100" />
						<Input label="Role / Title" placeholder="VP of Marketing" />
					</div>
					<div className="grid grid-cols-2 gap-4">
						<Input label="Company" placeholder="Acme Corp" />
						<Select label="Status" options={[{ value: "", label: "Select status" }, ...leadStatuses.map((s) => ({ value: s.value, label: s.label }))]} />
					</div>
					<div className="grid grid-cols-2 gap-4">
						<Select label="Source" options={[{ value: "", label: "Select source" }, ...leadSources.map((s) => ({ value: s, label: s }))]} />
					</div>
					<Input label="Notes" placeholder="Add any relevant notes about this contact..." />
				</div>
			</Modal>
		</AppShell>
	);
}
