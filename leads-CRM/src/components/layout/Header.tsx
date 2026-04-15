import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
	Menu,
	Bell,
	Search,
	ChevronDown,
	LogOut,
	User,
	Settings,
	Sun,
	Moon,
	Monitor,
	Check,
} from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";
import { useTheme } from "@/context/ThemeContext";
import { branding } from "@/config/branding";
import { themes, type ThemeId } from "@/config/theme";
import { Avatar } from "@/components/ui/Avatar";
import { notifications } from "@/data/mockData";

export function Header() {
	const { toggleMobile } = useSidebar();
	const { theme, setTheme } = useTheme();
	const navigate = useNavigate();
	const [showSearch, setShowSearch] = useState(false);
	const [showNotifications, setShowNotifications] = useState(false);
	const [showUserMenu, setShowUserMenu] = useState(false);
	const [showThemeMenu, setShowThemeMenu] = useState(false);

	const unreadCount = notifications.filter((n) => !n.read).length;

	const themeOptions = Object.values(themes);

	return (
		<header
			className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 lg:px-6 flex-shrink-0"
			style={{
				backgroundColor: "var(--color-bg-secondary)",
				borderBottom: "1px solid var(--color-border)",
			}}
		>
			{/* Left: Mobile menu + Search */}
			<div className="flex items-center gap-3">
				<button
					onClick={toggleMobile}
					className="lg:hidden p-2 rounded-xl hover:bg-[var(--color-bg-tertiary)] transition-colors"
				>
					<Menu size={20} style={{ color: "var(--color-text-secondary)" }} />
				</button>

				{/* Search */}
				<div className="relative">
					<button
						onClick={() => setShowSearch((v) => !v)}
						className="flex items-center gap-2 h-9 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] text-sm text-[var(--color-text-muted)] hover:border-[var(--color-text-muted)]/30 transition-colors"
					>
						<Search size={14} />
						<span className="hidden sm:inline">Search leads, contacts...</span>
						<kbd className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] bg-[var(--color-bg-tertiary)] rounded border border-[var(--color-border)] ml-8">
							<span>⌘</span>K
						</kbd>
					</button>

					<AnimatePresence>
						{showSearch && (
							<motion.div
								initial={{ opacity: 0, y: -8 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -8 }}
								className="absolute top-full mt-2 left-0 w-80 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl shadow-xl overflow-hidden"
							>
								<div className="flex items-center gap-3 px-4 py-3">
									<Search size={16} className="text-[var(--color-text-muted)]" />
									<input
										type="text"
										placeholder="Search leads, contacts, companies..."
										className="flex-1 text-sm bg-transparent outline-none text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]"
										autoFocus
									/>
								</div>
								<div className="border-t border-[var(--color-border)] px-4 py-2">
									<p className="text-xs text-[var(--color-text-muted)]">Quick results</p>
								</div>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</div>

			{/* Right: Theme + Notifications + User */}
			<div className="flex items-center gap-2">
				{/* Theme Switcher */}
				<div className="relative">
					<button
						onClick={() => {
							setShowThemeMenu((v) => !v);
							setShowNotifications(false);
							setShowUserMenu(false);
						}}
						className="p-2 rounded-xl hover:bg-[var(--color-bg-tertiary)] transition-colors"
						title="Switch theme"
					>
						{theme === "theme1" && <Sun size={18} style={{ color: "var(--color-text-secondary)" }} />}
						{theme === "theme2" && <Monitor size={18} style={{ color: "var(--color-text-secondary)" }} />}
						{theme === "theme3" && <Moon size={18} style={{ color: "var(--color-text-secondary)" }} />}
					</button>

					<AnimatePresence>
						{showThemeMenu && (
							<motion.div
								initial={{ opacity: 0, scale: 0.95, y: -4 }}
								animate={{ opacity: 1, scale: 1, y: 0 }}
								exit={{ opacity: 0, scale: 0.95, y: -4 }}
								transition={{ duration: 0.15 }}
								className="absolute top-full mt-2 right-0 w-56 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl shadow-xl overflow-hidden z-50"
							>
								<div className="px-4 py-3 border-b border-[var(--color-border)]">
									<p className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
										Theme
									</p>
								</div>
								<div className="p-2">
									{themeOptions.map((t) => (
										<button
											key={t.id}
											onClick={() => {
												setTheme(t.id as ThemeId);
												setShowThemeMenu(false);
											}}
											className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors hover:bg-[var(--color-bg-tertiary)]"
											style={{
												color: theme === t.id ? "var(--color-primary)" : "var(--color-text-secondary)",
											}}
										>
											<span className="text-[var(--color-text-secondary)]">
												{t.id === "theme1" ? <Sun size={16} /> : t.id === "theme2" ? <Monitor size={16} /> : <Moon size={16} />}
											</span>
											<div className="flex flex-col items-start">
												<span className="font-medium">{t.name}</span>
												<span className="text-xs text-[var(--color-text-muted)]">{t.description}</span>
											</div>
											{theme === t.id && (
												<Check size={14} className="ml-auto" style={{ color: "var(--color-primary)" }} />
											)}
										</button>
									))}
								</div>
							</motion.div>
						)}
					</AnimatePresence>
				</div>

				{/* Notifications */}
				<div className="relative">
					<button
						onClick={() => {
							setShowNotifications((v) => !v);
							setShowThemeMenu(false);
							setShowUserMenu(false);
						}}
						className="relative p-2 rounded-xl hover:bg-[var(--color-bg-tertiary)] transition-colors"
					>
						<Bell size={18} style={{ color: "var(--color-text-secondary)" }} />
						{unreadCount > 0 && (
							<span
								className="absolute top-1 right-1 w-4 h-4 rounded-full text-[9px] font-bold text-white flex items-center justify-center"
								style={{ backgroundColor: "var(--color-danger)" }}
							>
								{unreadCount}
							</span>
						)}
					</button>

					<AnimatePresence>
						{showNotifications && (
							<motion.div
								initial={{ opacity: 0, scale: 0.95, y: -4 }}
								animate={{ opacity: 1, scale: 1, y: 0 }}
								exit={{ opacity: 0, scale: 0.95, y: -4 }}
								transition={{ duration: 0.15 }}
								className="absolute top-full mt-2 right-0 w-80 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl shadow-xl overflow-hidden z-50"
							>
								<div
									className="flex items-center justify-between px-4 py-3 border-b border-[var(--color-border)]"
								>
									<p className="text-sm font-semibold text-[var(--color-text-primary)]">Notifications</p>
									<button className="text-xs text-[var(--color-primary)] font-medium">Mark all read</button>
								</div>
								<div className="max-h-80 overflow-y-auto">
									{notifications.map((notif) => (
										<div
											key={notif.id}
											className={[
												"px-4 py-3 border-b border-[var(--color-border-subtle)] transition-colors cursor-pointer hover:bg-[var(--color-bg-tertiary)]",
												!notif.read ? "bg-[var(--color-primary-soft)]/30" : "",
											].join(" ")}
										>
											<div className="flex items-start gap-3">
												{!notif.read && (
													<div
														className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
														style={{ backgroundColor: "var(--color-primary)" }}
													/>
												)}
												<div className={["flex-1", !notif.read ? "" : "ml-5"].join("")}>
													<p className="text-sm font-medium text-[var(--color-text-primary)]">{notif.title}</p>
													<p className="text-xs text-[var(--color-text-muted)] mt-0.5">{notif.description}</p>
													<p className="text-[10px] text-[var(--color-text-muted)] mt-1">{notif.time}</p>
												</div>
											</div>
										</div>
									))}
								</div>
							</motion.div>
						)}
					</AnimatePresence>
				</div>

				{/* User Menu */}
				<div className="relative">
					<button
						onClick={() => {
							setShowUserMenu((v) => !v);
							setShowThemeMenu(false);
							setShowNotifications(false);
						}}
						className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-[var(--color-bg-tertiary)] transition-colors"
					>
						<Avatar name={branding.user.name} size="sm" color="#3b82f6" />
						<div className="hidden sm:flex flex-col items-start">
							<span className="text-sm font-medium text-[var(--color-text-primary)]">
								{branding.user.name}
							</span>
							<span className="text-xs text-[var(--color-text-muted)]">{branding.user.role}</span>
						</div>
						<ChevronDown size={14} style={{ color: "var(--color-text-muted)" }} />
					</button>

					<AnimatePresence>
						{showUserMenu && (
							<motion.div
								initial={{ opacity: 0, scale: 0.95, y: -4 }}
								animate={{ opacity: 1, scale: 1, y: 0 }}
								exit={{ opacity: 0, scale: 0.95, y: -4 }}
								transition={{ duration: 0.15 }}
								className="absolute top-full mt-2 right-0 w-56 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl shadow-xl overflow-hidden z-50"
							>
								<div className="px-4 py-3 border-b border-[var(--color-border)]">
									<p className="text-sm font-semibold text-[var(--color-text-primary)]">
										{branding.user.name}
									</p>
									<p className="text-xs text-[var(--color-text-muted)]">{branding.user.email}</p>
								</div>
								<div className="p-2">
									<button
										onClick={() => {
											setShowUserMenu(false);
											navigate("/settings");
										}}
										className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] hover:text-[var(--color-text-primary)] transition-colors"
									>
										<User size={16} />
										Profile
									</button>
									<button
										onClick={() => {
											setShowUserMenu(false);
											navigate("/settings");
										}}
										className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] hover:text-[var(--color-text-primary)] transition-colors"
									>
										<Settings size={16} />
										Settings
									</button>
									<div className="border-t border-[var(--color-border)] my-1" />
									<button
										onClick={() => {
											setShowUserMenu(false);
											navigate("/login");
										}}
										className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[var(--color-danger)] hover:bg-[var(--color-danger-soft)] transition-colors"
									>
										<LogOut size={16} />
										Sign out
									</button>
								</div>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</div>
		</header>
	);
}
