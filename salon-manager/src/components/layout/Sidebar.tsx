import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
	LayoutDashboard, CalendarDays, Clock, Users, UserCog, Scissors,
	CreditCard, Building2, BarChart3, Megaphone, Settings, ChevronLeft,
	ChevronRight, Sparkles, Menu, X
} from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { appConfig, navItems } from '@/config/appConfig'
import { useSidebar } from '@/hooks/useMobile'
import { Avatar } from '@/components/ui/Avatar'
import { useTheme } from '@/theme/themeContext'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'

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
	const { collapsed, setCollapsed, mobileOpen, setMobileOpen, isMobile } = useSidebar()
	const { tokens } = useTheme()

	const content = (
		<div className={cn(
			'flex flex-col h-full relative',
			tokens.sidebar.bg,
			tokens.sidebar.border,
			!collapsed && 'w-[260px]',
			collapsed && 'w-[72px]'
		)}>
			{/* Logo */}
			<div className={cn('flex items-center h-16 px-4 border-b', tokens.sidebar.border)}>
				<div className="flex items-center gap-3 min-w-0">
					<div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/20">
						<Sparkles className="w-5 h-5 text-white" />
					</div>
					<AnimatePresence>
						{!collapsed && (
							<motion.div
								initial={{ opacity: 0, width: 0 }}
								animate={{ opacity: 1, width: 'auto' }}
								exit={{ opacity: 0, width: 0 }}
								transition={{ duration: 0.2 }}
								className="overflow-hidden"
							>
								<p className={cn('font-bold text-lg tracking-tight', tokens.sidebar.logoText)}>{appConfig.name}</p>
								<p className={cn('text-[10px] -mt-0.5 tracking-wider uppercase', tokens.sidebar.logoSubtext)}>{appConfig.fullName.split(' ').slice(1).join(' ')}</p>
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
							{!collapsed && (
								<motion.p
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									exit={{ opacity: 0 }}
									className={cn('text-[10px] font-semibold uppercase tracking-widest px-3 mb-2', tokens.sidebar.groupLabel)}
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
										onClick={() => isMobile && setMobileOpen(false)}
										className={cn(
											'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 relative',
											isActive ? tokens.sidebar.bgActive : tokens.sidebar.bgHover,
											isActive ? tokens.sidebar.textActive : tokens.sidebar.text
										)}
									>
										<span className={cn(isActive ? tokens.sidebar.iconActive : tokens.sidebar.icon, 'flex-shrink-0')}>
											{iconMap[item.icon]}
										</span>
										<AnimatePresence>
											{!collapsed && (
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
											{!collapsed && item.badge && (
												<motion.span
													initial={{ opacity: 0, scale: 0.8 }}
													animate={{ opacity: 1, scale: 1 }}
													exit={{ opacity: 0, scale: 0.8 }}
													className={cn('ml-auto text-[10px] font-semibold px-1.5 py-0.5 rounded-full', tokens.sidebar.badge)}
												>
													{item.badge}
												</motion.span>
											)}
										</AnimatePresence>
										{isActive && (
											<motion.div
												layoutId="activeSidebarIndicator"
												className={cn('absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-full', tokens.sidebar.activeIndicator)}
												transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
											/>
										)}
									</NavLink>
								)
							})}
						</div>
					</div>
				))}
			</nav>

			{/* User */}
			<div className={cn('p-3 border-t', tokens.sidebar.border)}>
				<div className={cn(
					'flex items-center gap-3 px-3 py-2.5 rounded-xl',
					'hover:bg-white/[0.06] transition-colors cursor-pointer'
				)}>
					<Avatar name="Admin User" avatar="AU" color="#3b82f6" size="sm" />
					<AnimatePresence>
						{!collapsed && (
							<motion.div
								initial={{ opacity: 0, width: 0 }}
								animate={{ opacity: 1, width: 'auto' }}
								exit={{ opacity: 0, width: 0 }}
								transition={{ duration: 0.2 }}
								className="overflow-hidden"
							>
								<p className={cn('text-sm font-medium truncate', tokens.sidebar.userName)}>Admin User</p>
								<p className={cn('text-[10px] truncate', tokens.sidebar.userEmail)}>admin@auralis.care</p>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</div>

			{/* Collapse button */}
			{!isMobile && (
				<button
					onClick={() => setCollapsed(!collapsed)}
					className={cn(
						'absolute -right-3 top-[72px] z-10',
						'w-6 h-6 rounded-full flex items-center justify-center shadow-lg',
						tokens.sidebar.collapseBtn
					)}
				>
					{collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
				</button>
			)}
		</div>
	)

	if (isMobile) {
		return (
			<>
				{/* Mobile overlay */}
				<AnimatePresence>
					{mobileOpen && (
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
							onClick={() => setMobileOpen(false)}
						/>
					)}
				</AnimatePresence>
				<AnimatePresence>
					{mobileOpen && (
						<motion.div
							initial={{ x: -280 }}
							animate={{ x: 0 }}
							exit={{ x: -280 }}
							transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
							className="fixed left-0 top-0 bottom-0 z-50 w-[260px]"
						>
							{content}
						</motion.div>
					)}
				</AnimatePresence>
			</>
		)
	}

	return <div className="w-[260px] flex-shrink-0">{content}</div>
}

export function MobileMenuButton() {
	const { setMobileOpen, isMobile } = useSidebar()
	if (!isMobile) return null
	return (
		<button
			onClick={() => setMobileOpen(true)}
			className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
		>
			<Menu className="w-5 h-5" />
		</button>
	)
}
