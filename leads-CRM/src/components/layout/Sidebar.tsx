import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
	LayoutDashboard,
	Users,
	Kanban,
	Contact,
	Building2,
	Activity,
	CheckSquare,
	CalendarDays,
	BarChart3,
	UsersRound,
	Settings,
	ChevronLeft,
	ChevronRight,
} from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";
import { branding } from "@/config/branding";
import { sidebarNavItems } from "@/config/theme";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
	LayoutDashboard,
	Users,
	Kanban,
	Contact,
	Building2,
	Activity,
	CheckSquare,
	CalendarDays,
	BarChart3,
	UsersRound,
	Settings,
};

export function Sidebar() {
	const { isOpen, isMobileOpen, toggle, closeMobile, toggleMobile } = useSidebar();
	const location = useLocation();

	const sidebarContent = (
		<div
			className="flex flex-col h-full"
			style={{
				backgroundColor: "var(--color-sidebar-bg)",
				borderRight: "1px solid var(--color-sidebar-border)",
			}}
		>
			{/* Logo area */}
			<div
				className="flex items-center gap-3 px-5 py-5 flex-shrink-0"
				style={{ borderBottom: "1px solid var(--color-sidebar-border)" }}
			>
				<div className="w-9 h-9 rounded-xl bg-[var(--color-primary)] flex items-center justify-center flex-shrink-0 shadow-md shadow-blue-500/20">
					<svg width="18" height="18" viewBox="0 0 24 24" fill="none">
						<path d="M4 8h16M4 12h12M4 16h8" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
					</svg>
				</div>
				<AnimatePresence>
					{isOpen && (
						<motion.div
							initial={{ opacity: 0, width: 0 }}
							animate={{ opacity: 1, width: "auto" }}
							exit={{ opacity: 0, width: 0 }}
							transition={{ duration: 0.2 }}
							className="overflow-hidden"
						>
							<span className="font-bold text-base whitespace-nowrap" style={{ color: "var(--color-sidebar-text-active)" }}>
								{branding.logoText}
							</span>
						</motion.div>
					)}
				</AnimatePresence>
			</div>

			{/* Navigation */}
			<nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
				{sidebarNavItems.map((section) => (
					<div key={section.section}>
						<AnimatePresence>
							{isOpen && (
								<motion.p
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									exit={{ opacity: 0 }}
									className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest"
									style={{ color: "var(--color-sidebar-text)" }}
								>
									{section.section}
								</motion.p>
							)}
						</AnimatePresence>
						<div className="space-y-0.5">
							{section.items.map((item) => {
								const Icon = iconMap[item.icon] ?? LayoutDashboard;
								const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + "/");

								return (
									<NavLink
										key={item.path}
										to={item.path}
										onClick={closeMobile}
										className={[
											"flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 relative group",
											isActive
												? "font-medium"
												: "hover:opacity-90",
										].join(" ")}
										style={
											isActive
												? {
														backgroundColor: "var(--color-sidebar-text-active-bg)",
														color: "var(--color-sidebar-text-active)",
													}
												: {
														color: isActive
															? "var(--color-sidebar-text-active)"
															: "var(--color-sidebar-text-hover)",
												}
										}
									>
										{isActive && (
											<motion.div
												layoutId="activeIndicator"
												className="absolute inset-0 rounded-xl opacity-10"
												style={{ backgroundColor: "var(--color-sidebar-text-active)" }}
												transition={{ type: "spring", damping: 25, stiffness: 300 }}
											/>
										)}
										<Icon
											size={18}
											className="flex-shrink-0"
										/>
										<AnimatePresence>
											{isOpen && (
												<motion.span
													initial={{ opacity: 0, width: 0 }}
													animate={{ opacity: 1, width: "auto" }}
													exit={{ opacity: 0, width: 0 }}
													transition={{ duration: 0.15 }}
													className="text-sm font-medium whitespace-nowrap overflow-hidden"
												>
													{item.label}
												</motion.span>
											)}
										</AnimatePresence>
									</NavLink>
								);
							})}
						</div>
					</div>
				))}
			</nav>

			{/* Collapse toggle */}
			<div
				className="px-3 py-4 flex-shrink-0"
				style={{ borderTop: "1px solid var(--color-sidebar-border)" }}
			>
				<button
					onClick={toggle}
					className="hidden lg:flex items-center justify-center w-full h-9 rounded-xl transition-colors duration-200"
					style={{
						backgroundColor: isOpen ? "transparent" : "var(--color-sidebar-bg-hover)",
						color: "var(--color-sidebar-text)",
					}}
				>
					{isOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
				</button>
			</div>
		</div>
	);

	return (
		<>
			{/* Desktop sidebar */}
			<aside
				className="hidden lg:flex flex-col h-screen sticky top-0 transition-all duration-300 flex-shrink-0"
				style={{ width: isOpen ? 240 : 72 }}
			>
				{sidebarContent}
			</aside>

			{/* Mobile sidebar */}
			<AnimatePresence>
				{isMobileOpen && (
					<>
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							className="fixed inset-0 z-40 bg-black/40 lg:hidden"
							onClick={closeMobile}
						/>
						<motion.aside
							initial={{ x: -280 }}
							animate={{ x: 0 }}
							exit={{ x: -280 }}
							transition={{ type: "spring", damping: 30, stiffness: 300 }}
							className="fixed left-0 top-0 bottom-0 z-50 lg:hidden"
							style={{ width: 260 }}
						>
							{sidebarContent}
						</motion.aside>
					</>
				)}
			</AnimatePresence>
		</>
	);
}
