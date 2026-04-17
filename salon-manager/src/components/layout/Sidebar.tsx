import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
	LayoutDashboard, CalendarDays, Clock, Users, UserCog, Scissors,
	CreditCard, Building2, BarChart3, Megaphone, Settings, ChevronLeft,
	ChevronRight, Sparkles, Menu
} from 'lucide-react'
import { useSidebar } from '@/hooks/SidebarContext'
import { appConfig, navItems } from '@/config/appConfig'
import { Avatar } from '@/components/ui/Avatar'

const iconMap: Record<string, React.ReactNode> = {
	LayoutDashboard: <LayoutDashboard className="w-4.5 h-4.5" />,
	CalendarDays: <CalendarDays className="w-4.5 h-4.5" />,
	Clock: <Clock className="w-4.5 h-4.5" />,
	Users: <Users className="w-4.5 h-4.5" />,
	UserCog: <UserCog className="w-4.5 h-4.5" />,
	Scissors: <Scissors className="w-4.5 h-4.5" />,
	CreditCard: <CreditCard className="w-4.5 h-4.5" />,
	Building2: <Building2 className="w-4.5 h-4.5" />,
	BarChart3: <BarChart3 className="w-4.5 h-4.5" />,
	Megaphone: <Megaphone className="w-4.5 h-4.5" />,
	Settings: <Settings className="w-4.5 h-4.5" />,
}

export function Sidebar() {
	const location = useLocation()
	const { isOpen, isMobileOpen, toggle, closeMobile, isMobile } = useSidebar()

	const sidebarContent = (
		<div
			className="flex flex-col h-full"
			style={{
				backgroundColor: 'var(--color-sidebar-bg)',
				borderRight: '1px solid var(--color-sidebar-border)',
			}}
		>
			{/* Logo */}
			<div
				className="flex items-center h-16 px-4 shrink-0"
				style={{ borderBottom: '1px solid var(--color-sidebar-border)' }}
			>
				<div className="flex items-center gap-3 min-w-0">
					<div
						className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-lg"
						style={{ background: 'var(--color-sidebar-logo-bg)' }}
					>
						<Sparkles className="w-5 h-5" style={{ color: 'var(--color-sidebar-logo-icon)' }} />
					</div>
					<AnimatePresence>
						{isOpen && (
							<motion.div
								initial={{ opacity: 0, width: 0 }}
								animate={{ opacity: 1, width: 'auto' }}
								exit={{ opacity: 0, width: 0 }}
								transition={{ duration: 0.2 }}
								className="overflow-hidden"
							>
								<p
									className="font-bold text-lg tracking-tight"
									style={{ color: 'var(--color-sidebar-logo-text)' }}
								>
									{appConfig.name}
								</p>
								<p
									className="text-[10px] -mt-0.5 tracking-wider uppercase"
									style={{ color: 'var(--color-sidebar-text)' }}
								>
									{appConfig.fullName.split(' ').slice(1).join(' ')}
								</p>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</div>

			{/* Navigation */}
			<nav className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
				{navItems.map(group => (
					<div key={group.group}>
						<AnimatePresence>
							{isOpen && (
								<motion.p
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									exit={{ opacity: 0 }}
									className="text-[10px] font-semibold uppercase tracking-widest px-3 mb-2"
									style={{ color: 'var(--color-sidebar-text)' }}
								>
									{group.group}
								</motion.p>
							)}
						</AnimatePresence>
						<div className="space-y-0.5">
							{group.items.map(item => {
								const isActive = location.pathname === item.path
								return (
									<NavLink
										key={item.path}
										to={item.path}
										onClick={closeMobile}
										className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 relative"
										style={{
											backgroundColor: isActive
												? 'var(--color-sidebar-bg-active)'
												: 'var(--color-sidebar-bg-hover)',
											color: isActive
												? 'var(--color-sidebar-text-active)'
												: 'var(--color-sidebar-text)',
										}}
									>
										<span
											className="shrink-0"
											style={{ color: isActive ? 'var(--color-sidebar-icon-active)' : 'var(--color-sidebar-text)' }}
										>
											{iconMap[item.icon]}
										</span>
										<AnimatePresence>
											{isOpen && (
												<motion.span
													initial={{ opacity: 0, width: 0 }}
													animate={{ opacity: 1, width: 'auto' }}
													exit={{ opacity: 0, width: 0 }}
													transition={{ duration: 0.2 }}
													className="text-sm font-medium whitespace-nowrap overflow-hidden"
												>
													{item.label}
												</motion.span>
											)}
										</AnimatePresence>
										<AnimatePresence>
											{isOpen && item.badge && (
												<motion.span
													initial={{ opacity: 0, scale: 0.8 }}
													animate={{ opacity: 1, scale: 1 }}
													exit={{ opacity: 0, scale: 0.8 }}
													className="ml-auto text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
													style={{
														backgroundColor: 'var(--color-sidebar-badge-bg)',
														color: 'var(--color-sidebar-badge-text)',
													}}
												>
													{item.badge}
												</motion.span>
											)}
										</AnimatePresence>
										{isActive && (
											<motion.div
												layoutId="activeSidebarIndicator"
												className="absolute left-0 top-1/2 -translate-y-1/2 w-0.75 h-5 rounded-full"
												style={{ backgroundColor: 'var(--color-primary)' }}
												transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
											/>
										)}
									</NavLink>
								)
							})}
						</div>
					</div>
				))}

				{/* User */}
				<div>
					<AnimatePresence>
						{isOpen && (
							<motion.p
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								className="text-[10px] font-semibold uppercase tracking-widest px-3 mb-2"
								style={{ color: 'var(--color-sidebar-text)' }}
							>
								Account
							</motion.p>
						)}
					</AnimatePresence>
					<div className="space-y-0.5">
						<div
							className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer"
							style={{ transition: 'background-color 150ms' }}
							onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--color-sidebar-bg-hover)')}
							onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
						>
							<Avatar name="Admin User" avatar="AU" color="#3b82f6" size="sm" />
							<AnimatePresence>
								{isOpen && (
									<motion.div
										initial={{ opacity: 0, width: 0 }}
										animate={{ opacity: 1, width: 'auto' }}
										exit={{ opacity: 0, width: 0 }}
										transition={{ duration: 0.2 }}
										className="overflow-hidden"
									>
										<p className="text-sm font-medium truncate" style={{ color: 'var(--color-sidebar-text)' }}>
											Admin User
										</p>
										<p className="text-[10px] truncate" style={{ color: 'var(--color-sidebar-text)' }}>
											admin@auralis.care
										</p>
									</motion.div>
								)}
							</AnimatePresence>
						</div>
					</div>
				</div>
			</nav>

			{/* Collapse toggle */}
			{!isMobile && (
				<div
					className="px-3 py-2 shrink-0"
					style={{ borderTop: '1px solid var(--color-sidebar-border)' }}
				>
					<button
						onClick={toggle}
						className="flex items-center justify-center w-full h-9 rounded-xl transition-colors duration-200"
						style={{
							backgroundColor: isOpen ? 'transparent' : 'var(--color-sidebar-bg-hover)',
							color: 'var(--color-sidebar-text)',
						}}
					>
						{isOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
					</button>
				</div>
			)}
		</div>
	)

	return (
		<>
			{/* Desktop sidebar */}
			<aside
				className="hidden lg:flex flex-col h-screen sticky top-0 transition-all duration-300 shrink-0"
				style={{ width: isOpen ? 260 : 72 }}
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
							className="fixed inset-0 z-40 lg:hidden"
							style={{ backgroundColor: 'var(--color-overlay)' }}
							onClick={closeMobile}
						/>
						<motion.aside
							initial={{ x: -280 }}
							animate={{ x: 0 }}
							exit={{ x: -280 }}
							transition={{ type: 'spring', damping: 30, stiffness: 300 }}
							className="fixed left-0 top-0 bottom-0 z-50 lg:hidden"
							style={{ width: 260 }}
						>
							{sidebarContent}
						</motion.aside>
					</>
				)}
			</AnimatePresence>
		</>
	)
}

export function MobileMenuButton() {
	const { toggleMobile, isMobile } = useSidebar()
	if (!isMobile) return null
	return (
		<button
			onClick={toggleMobile}
			className="p-2 rounded-lg"
			style={{ color: 'var(--color-text-muted)' }}
		>
			<Menu className="w-5 h-5" />
		</button>
	)
}
