import { useState } from "react";
import { motion } from "framer-motion";
import { Sun, Monitor, Moon, Check, Bell, Shield, Palette, Sliders, Users, Link, Globe } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { branding } from "@/config/branding";
import { themes } from "@/config/theme";

export function SettingsPage() {
	const [activeSection, setActiveSection] = useState("profile");
	const { theme, setTheme } = { theme: "theme1" as const, setTheme: (t: "theme1" | "theme2" | "theme3") => {} };

	const sections = [
		{ id: "profile", label: "Agency Profile", icon: Globe },
		{ id: "branding", label: "Branding", icon: Palette },
		{ id: "notifications", label: "Notifications", icon: Bell },
		{ id: "pipeline", label: "Pipeline Settings", icon: Sliders },
		{ id: "team", label: "Team & Permissions", icon: Users },
		{ id: "integrations", label: "Integrations", icon: Link },
		{ id: "security", label: "Security", icon: Shield },
	];

	return (
		<AppShell>
			<div className="min-h-screen">
				<PageHeader
					title="Settings"
					subtitle="Manage your CRM configuration and preferences"
					breadcrumbs={[{ label: "Settings" }]}
				/>

				<div className="p-6 lg:p-8">
					<div className="flex flex-col xl:flex-row gap-8">
						{/* Sidebar */}
						<div className="xl:w-56 flex-shrink-0">
							<Card padding="sm">
								<nav className="space-y-0.5">
									{sections.map((section) => {
										const Icon = section.icon;
										return (
											<button
												key={section.id}
												onClick={() => setActiveSection(section.id)}
												className={[
													"w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-left",
													activeSection === section.id
														? "bg-[var(--color-primary-soft)] text-[var(--color-primary)]"
														: "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] hover:text-[var(--color-text-primary)]",
												].join(" ")}
											>
												<Icon size={16} />
												{section.label}
											</button>
										);
									})}
								</nav>
							</Card>
						</div>

						{/* Content */}
						<div className="flex-1 min-w-0">
							{activeSection === "profile" && (
								<SettingsSection title="Agency Profile" description="Basic information about your agency">
									<div className="space-y-4">
										<div className="grid grid-cols-2 gap-4">
											<Input label="Agency Name" defaultValue={branding.agency.name} />
											<Input label="Website" defaultValue={`https://${branding.agency.website}`} />
										</div>
										<Input label="Contact Email" defaultValue={branding.agency.email} />
										<Input label="Phone" defaultValue={branding.agency.phone} />
										<Textarea label="Address" defaultValue={branding.agency.address} rows={2} />
										<div className="flex justify-end pt-2">
											<Button>Save Changes</Button>
										</div>
									</div>
								</SettingsSection>
							)}

							{activeSection === "branding" && (
								<SettingsSection title="Branding & Theme" description="Customize the look and feel of your CRM">
									<div className="space-y-6">
										{/* Theme Selection */}
										<div>
											<p className="text-sm font-medium text-[var(--color-text-primary)] mb-3">Theme</p>
											<div className="grid grid-cols-3 gap-4">
												{Object.values(themes).map((t) => (
													<button
														key={t.id}
														onClick={() => setTheme(t.id as "theme1" | "theme2" | "theme3")}
														className={[
															"p-4 rounded-xl border-2 transition-all text-left",
															"hover:border-[var(--color-primary)]",
														].join(" ")}
														style={{
															borderColor: "var(--color-border)",
														}}
													>
														<div className="flex items-center gap-3 mb-2">
															{t.id === "theme1" && <Sun size={16} className="text-[var(--color-text-secondary)]" />}
															{t.id === "theme2" && <Monitor size={16} className="text-[var(--color-text-secondary)]" />}
															{t.id === "theme3" && <Moon size={16} className="text-[var(--color-text-secondary)]" />}
															<span className="text-sm font-medium text-[var(--color-text-primary)]">{t.name}</span>
														</div>
														<p className="text-xs text-[var(--color-text-muted)]">{t.description}</p>
													</button>
												))}
											</div>
										</div>

										<div className="border-t border-[var(--color-border)] pt-6">
											<p className="text-sm font-medium text-[var(--color-text-primary)] mb-3">Brand Colors</p>
											<div className="grid grid-cols-2 gap-4">
												<Input label="Primary Color" defaultValue={branding.primaryColor} type="color" />
												<Input label="Logo Text" defaultValue={branding.logoText} />
											</div>
										</div>

										<div className="flex justify-end pt-2">
											<Button>Save Changes</Button>
										</div>
									</div>
								</SettingsSection>
							)}

							{activeSection === "notifications" && (
								<SettingsSection title="Notification Preferences" description="Choose how you want to be notified">
									<div className="space-y-4">
										{[
											{ label: "New lead assigned", desc: "When a new lead is assigned to you", defaultChecked: true },
											{ label: "Meeting reminders", desc: "30 minutes before a scheduled meeting", defaultChecked: true },
											{ label: "Deal stage changes", desc: "When a deal moves to a new stage", defaultChecked: true },
											{ label: "Daily digest", desc: "Summary of your daily activity", defaultChecked: false },
											{ label: "Weekly report", desc: "Pipeline and performance summary", defaultChecked: true },
											{ label: "Task reminders", desc: "When tasks are due or overdue", defaultChecked: true },
										].map((item) => (
											<div
												key={item.label}
												className="flex items-center justify-between p-4 rounded-xl bg-[var(--color-bg)]"
											>
												<div>
													<p className="text-sm font-medium text-[var(--color-text-primary)]">{item.label}</p>
													<p className="text-xs text-[var(--color-text-muted)] mt-0.5">{item.desc}</p>
												</div>
												<label className="relative inline-flex items-center cursor-pointer">
													<input type="checkbox" className="sr-only peer" defaultChecked={item.defaultChecked} />
													<div className="w-10 h-6 bg-[var(--color-border)] peer-focus:ring-2 peer-focus:ring-[var(--color-primary)] rounded-full peer peer-checked:after:translate-x-4 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--color-primary)]" />
												</label>
											</div>
										))}
									</div>
								</SettingsSection>
							)}

							{activeSection === "pipeline" && (
								<SettingsSection title="Pipeline Settings" description="Configure your deal pipeline stages">
									<div className="space-y-4">
										<div>
											<p className="text-sm font-medium text-[var(--color-text-primary)] mb-3">Deal Stages</p>
											<div className="space-y-2">
												{["New", "Contacted", "Qualified", "Proposal Sent", "Negotiation", "Won", "Lost"].map((stage, i) => (
													<div key={stage} className="flex items-center gap-3 p-3 rounded-xl bg-[var(--color-bg)]">
														<div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold" style={{ backgroundColor: `${["#3b82f6","#6366f1","#f59e0b","#8b5cf6","#f97316","#22c55e","#ef4444"][i]}20`, color: ["#3b82f6","#6366f1","#f59e0b","#8b5cf6","#f97316","#22c55e","#ef4444"][i] }}>
															{i + 1}
														</div>
														<span className="text-sm text-[var(--color-text-primary)]">{stage}</span>
													</div>
												))}
											</div>
										</div>
										<div className="flex justify-end pt-2">
											<Button>Save Changes</Button>
										</div>
									</div>
								</SettingsSection>
							)}

							{activeSection === "team" && (
								<SettingsSection title="Team & Permissions" description="Manage team members and access levels">
									<div className="space-y-4">
										{[
											{ role: "Admin", desc: "Full access to all features and settings", level: 3 },
											{ role: "Manager", desc: "Can manage leads and team members", level: 2 },
											{ role: "Sales Rep", desc: "Can manage own leads and deals", level: 1 },
										].map((role) => (
											<div key={role.role} className="flex items-center justify-between p-4 rounded-xl bg-[var(--color-bg)]">
												<div>
													<p className="text-sm font-medium text-[var(--color-text-primary)]">{role.role}</p>
													<p className="text-xs text-[var(--color-text-muted)] mt-0.5">{role.desc}</p>
												</div>
												<Badge variant={role.level === 3 ? "primary" : role.level === 2 ? "info" : "muted"}>
													Level {role.level}
												</Badge>
											</div>
										))}
									</div>
								</SettingsSection>
							)}

							{activeSection === "integrations" && (
								<SettingsSection title="Integrations" description="Connect with your favorite tools">
									<div className="space-y-3">
										{[
											{ name: "Slack", desc: "Get notifications in Slack", connected: true },
											{ name: "Google Calendar", desc: "Sync meetings with Google Calendar", connected: true },
											{ name: "HubSpot", desc: "Import contacts from HubSpot", connected: false },
											{ name: "Zapier", desc: "Automate workflows with Zapier", connected: false },
											{ name: "Stripe", desc: "Track payments and invoices", connected: false },
										].map((integration) => (
											<div key={integration.name} className="flex items-center justify-between p-4 rounded-xl bg-[var(--color-bg)]">
												<div>
													<p className="text-sm font-medium text-[var(--color-text-primary)]">{integration.name}</p>
													<p className="text-xs text-[var(--color-text-muted)] mt-0.5">{integration.desc}</p>
												</div>
												{integration.connected ? (
													<Badge variant="success">Connected</Badge>
												) : (
													<Button variant="outline" size="sm">Connect</Button>
												)}
											</div>
										))}
									</div>
								</SettingsSection>
							)}

							{activeSection === "security" && (
								<SettingsSection title="Security" description="Manage your account security settings">
									<div className="space-y-4">
										<Input label="Current Password" type="password" placeholder="Enter current password" />
										<Input label="New Password" type="password" placeholder="Enter new password" />
										<Input label="Confirm Password" type="password" placeholder="Confirm new password" />
										<div className="flex items-center justify-between p-4 rounded-xl bg-[var(--color-bg)]">
											<div>
												<p className="text-sm font-medium text-[var(--color-text-primary)]">Two-Factor Authentication</p>
												<p className="text-xs text-[var(--color-text-muted)] mt-0.5">Add an extra layer of security</p>
											</div>
											<Button variant="outline" size="sm">Enable 2FA</Button>
										</div>
										<div className="flex justify-end pt-2">
											<Button>Update Password</Button>
										</div>
									</div>
								</SettingsSection>
							)}
						</div>
					</div>
				</div>
			</div>
		</AppShell>
	);
}

function SettingsSection({
	title,
	description,
	children,
}: {
	title: string;
	description: string;
	children: React.ReactNode;
}) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 8 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.25 }}
		>
			<Card>
				<div className="mb-6">
					<h2 className="text-lg font-semibold text-[var(--color-text-primary)]">{title}</h2>
					<p className="text-sm text-[var(--color-text-muted)] mt-1">{description}</p>
				</div>
				{children}
			</Card>
		</motion.div>
	);
}
