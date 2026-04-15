import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Plus, Video, Phone, MapPin, Calendar, Clock, Users as UsersIcon, ChevronRight } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Modal } from "@/components/ui/Modal";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { meetings, contacts, teamMembers } from "@/data/mockData";

export function MeetingsPage() {
	const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
	const [showAddModal, setShowAddModal] = useState(false);

	const upcoming = meetings.filter((m) => m.status === "scheduled");
	const past = meetings.filter((m) => m.status === "completed");
	const displayMeetings = tab === "upcoming" ? upcoming : past;

	const typeIcons: Record<string, React.ReactNode> = {
		video: <Video size={14} style={{ color: "#3b82f6" }} />,
		phone: <Phone size={14} style={{ color: "#10b981" }} />,
		"in-person": <MapPin size={14} style={{ color: "#8b5cf6" }} />,
	};

	return (
		<AppShell>
			<div className="min-h-screen">
				<PageHeader
					title="Meetings & Calendar"
					subtitle={`${upcoming.length} upcoming meetings`}
					breadcrumbs={[{ label: "Meetings" }]}
					actions={<Button icon={<Plus size={16} />} onClick={() => setShowAddModal(true)}>Schedule Meeting</Button>}
				/>

				<div className="p-6 lg:p-8 space-y-6">
					{/* Tabs */}
					<div className="flex items-center gap-1 p-1 bg-[var(--color-bg-tertiary)] rounded-xl w-fit">
						<button
							onClick={() => setTab("upcoming")}
							className={[
								"flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200",
								tab === "upcoming"
									? "bg-[var(--color-surface)] text-[var(--color-text-primary)] shadow-sm"
									: "text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]",
							].join(" ")}
						>
							Upcoming ({upcoming.length})
						</button>
						<button
							onClick={() => setTab("past")}
							className={[
								"flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200",
								tab === "past"
									? "bg-[var(--color-surface)] text-[var(--color-text-primary)] shadow-sm"
									: "text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]",
							].join(" ")}
						>
							Past ({past.length})
						</button>
					</div>

					{/* Meeting List */}
					<div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
						{displayMeetings.map((meeting, i) => {
							const isPast = meeting.status === "completed";
							return (
								<motion.div
									key={meeting.id}
									initial={{ opacity: 0, y: 12 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: i * 0.06 }}
								>
									<Card hoverable className={["h-full", isPast ? "opacity-75" : ""].join(" ")}>
										{/* Date header */}
										<div className="flex items-center gap-3 mb-4">
											<div
												className="w-14 h-14 rounded-xl flex flex-col items-center justify-center flex-shrink-0"
												style={{ backgroundColor: isPast ? "var(--color-bg-tertiary)" : "var(--color-primary-soft)" }}
											>
												<span
													className="text-[10px] font-bold uppercase"
													style={{ color: isPast ? "var(--color-text-muted)" : "var(--color-primary)" }}
												>
													{new Date(meeting.date).toLocaleDateString("en-US", { month: "short" })}
												</span>
												<span
													className="text-2xl font-bold leading-none"
													style={{ color: isPast ? "var(--color-text-muted)" : "var(--color-primary)" }}
												>
													{new Date(meeting.date).getDate()}
												</span>
											</div>
											<div>
												<p className="text-sm font-semibold text-[var(--color-text-primary)]">{meeting.title}</p>
												<div className="flex items-center gap-2 mt-1">
													{typeIcons[meeting.type]}
													<span className="text-xs text-[var(--color-text-muted)] capitalize">{meeting.type}</span>
													<span className="text-xs text-[var(--color-text-muted)]">·</span>
													<Clock size={11} className="text-[var(--color-text-muted)]" />
													<span className="text-xs text-[var(--color-text-muted)]">{meeting.time}</span>
												</div>
											</div>
										</div>

										{/* Description */}
										<p className="text-xs text-[var(--color-text-secondary)] mb-4 line-clamp-2">{meeting.description}</p>

										{/* Agenda */}
										<div className="mb-4 p-3 rounded-xl bg-[var(--color-bg)]">
											<p className="text-[10px] font-semibold text-[var(--color-text-muted)] uppercase mb-1.5">Agenda</p>
											<p className="text-xs text-[var(--color-text-secondary)] whitespace-pre-line leading-relaxed">{meeting.agenda}</p>
										</div>

										{/* Attendees */}
										<div className="mb-4">
											<div className="flex items-center gap-2 mb-2">
												<UsersIcon size={12} className="text-[var(--color-text-muted)]" />
												<span className="text-[10px] font-semibold text-[var(--color-text-muted)] uppercase">
													{meeting.attendees.length} Attendees
												</span>
											</div>
											<div className="flex flex-wrap gap-1.5">
												{meeting.attendees.map((a) => (
													<span key={a} className="text-xs px-2 py-0.5 rounded-full bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)]">
														{a}
													</span>
												))}
											</div>
										</div>

										{/* Footer */}
										<div className="flex items-center justify-between pt-3 border-t border-[var(--color-border-subtle)]">
											<div className="flex items-center gap-2">
												<Avatar name={meeting.assignedTo.name} size="xs" color={meeting.assignedTo.color} />
												<span className="text-xs text-[var(--color-text-muted)]">{meeting.assignedTo.name.split(" ")[0]}</span>
											</div>
											{meeting.joinUrl && !isPast && (
												<Button size="xs" icon={<Video size={12} />}>
													Join
												</Button>
											)}
											{meeting.notes && isPast && (
												<Badge variant="success" size="xs">Completed</Badge>
											)}
										</div>
									</Card>
								</motion.div>
							);
						})}
					</div>
				</div>
			</div>

			<Modal
				isOpen={showAddModal}
				onClose={() => setShowAddModal(false)}
				title="Schedule Meeting"
				footer={<><Button variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button><Button onClick={() => setShowAddModal(false)}>Schedule</Button></>}
			>
				<div className="space-y-4">
					<Input label="Meeting Title" placeholder="e.g., Proposal Review Call" />
					<Textarea label="Description" placeholder="Meeting agenda and purpose..." rows={3} />
					<div className="grid grid-cols-2 gap-4">
						<Input label="Date" type="date" />
						<Input label="Time" type="time" />
					</div>
					<div className="grid grid-cols-2 gap-4">
						<Select label="Type" options={[{ value: "video", label: "Video Call" }, { value: "phone", label: "Phone Call" }, { value: "in-person", label: "In Person" }]} />
						<Select label="Duration" options={[{ value: "15", label: "15 minutes" }, { value: "30", label: "30 minutes" }, { value: "45", label: "45 minutes" }, { value: "60", label: "1 hour" }]} />
					</div>
					<Select label="Assigned To" options={[{ value: "", label: "Select..." }, ...teamMembers.map((m) => ({ value: m.id, label: m.name }))]} />
					<Input label="Meeting Link (optional)" placeholder="https://..." />
				</div>
			</Modal>
		</AppShell>
	);
}
