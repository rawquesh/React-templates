import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
	Search, Bell, Plus, Sun, Moon, Monitor, ChevronDown,
	LogOut, User, Settings, HelpCircle, X
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar } from '@/components/ui/Avatar'
import {
	DropdownMenu, DropdownTrigger, DropdownContent, DropdownItem, DropdownSeparator
} from '@/components/ui/Dropdown'
import { useTheme, type ThemeMode } from '@/theme/themeContext'
import { themeMeta } from '@/theme/themeTokens'

const themeIcons: Record<string, React.ReactNode> = {
	Sun: <Sun className="w-3.5 h-3.5" />,
	Moon: <Moon className="w-3.5 h-3.5" />,
	Monitor: <Monitor className="w-3.5 h-3.5" />,
}

export function Header() {
	const location = useLocation()
	const navigate = useNavigate()
	const { theme, setTheme } = useTheme()
	const [showTheme, setShowTheme] = useState(false)
	const [showNotifications, setShowNotifications] = useState(false)

	const pageTitles: Record<string, { title: string; subtitle: string }> = {
		'/dashboard': { title: 'Dashboard', subtitle: 'Welcome back, Admin' },
		'/appointments': { title: 'Appointments', subtitle: 'Manage your bookings & schedules' },
		'/customers': { title: 'Customers', subtitle: 'Client profiles & records' },
		'/staff': { title: 'Staff', subtitle: 'Team management & performance' },
		'/services': { title: 'Services', subtitle: 'Service catalog & pricing' },
		'/schedule': { title: 'Schedule', subtitle: 'Weekly planner & time slots' },
		'/payments': { title: 'Payments', subtitle: 'Revenue & transactions' },
		'/reports': { title: 'Reports', subtitle: 'Analytics & insights' },
		'/branches': { title: 'Branches', subtitle: 'Locations & capacity' },
		'/announcements': { title: 'Announcements', subtitle: 'Broadcasts & notices' },
		'/settings': { title: 'Settings', subtitle: 'Configuration & preferences' },
	}

	const notifications = [
		{ id: 1, title: 'New booking', message: 'Amelia Martinez booked Hair Spa Treatment', time: '2 min ago', unread: true },
		{ id: 2, title: 'Payment received', message: '$180 from Charlotte Wilson', time: '15 min ago', unread: true },
		{ id: 3, title: 'Reminder', message: 'Liam Anderson appointment in 30 minutes', time: '28 min ago', unread: false },
		{ id: 4, title: 'Cancellation', message: 'Ethan Brown cancelled appointment', time: '1 hour ago', unread: false },
	]

	const pageInfo = pageTitles[location.pathname] || { title: 'Auralis', subtitle: '' }
	const unreadCount = notifications.filter(n => n.unread).length

	const handleLogout = () => {
		navigate('/login')
	}

	return (
		<header
			className="h-16 flex items-center justify-between px-6 border-b relative z-60"
			style={{
				backgroundColor: 'var(--color-bg-glass)',
				borderColor: 'var(--color-border)',
			}}
		>
			{/* Left: Page title */}
			<div className="flex items-center gap-4">
				<div>
					<h1 className="text-base font-semibold" style={{ color: 'var(--color-text-primary)' }}>
						{pageInfo.title}
					</h1>
					<p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
						{pageInfo.subtitle}
					</p>
				</div>
			</div>

			{/* Right: Actions */}
			<div className="flex items-center gap-2">
				{/* Search */}
				<div className="relative hidden md:block">
					<Search
						className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
						style={{ color: 'var(--color-text-muted)' }}
					/>
					<input
						type="text"
						placeholder="Search..."
						className={cn(
							'h-9 w-56 rounded-lg border pl-9 pr-3 text-sm',
							'placeholder:text-slate-400',
							'focus:outline-none focus:ring-2 focus:ring-blue-500/30',
							'transition-all duration-150 shadow-sm',
						)}
						style={{
							backgroundColor: 'var(--color-input-bg)',
							borderColor: 'var(--color-input-border)',
							color: 'var(--color-text-primary)',
						}}
					/>
				</div>

				{/* Theme Switcher */}
				<div className="relative">
					<button
						onClick={() => setShowTheme(!showTheme)}
						className="h-9 flex items-center gap-1.5 px-2.5 rounded-lg transition-all duration-150 shadow-sm"
						style={{
							backgroundColor: 'var(--color-input-bg)',
							borderColor: 'var(--color-input-border)',
							color: 'var(--color-text-muted)',
						}}
					>
						<span>
							{themeIcons[themeMeta[theme].icon]}
						</span>
						<span className="text-xs font-medium hidden lg:inline" style={{ color: 'var(--color-text-primary)' }}>
							{themeMeta[theme].label}
						</span>
						<ChevronDown style={{ width: 12, height: 12, color: 'var(--color-text-muted)' }} />
					</button>

					<AnimatePresence>
						{showTheme && (
							<>
								<div className="fixed inset-0 z-40" onClick={() => setShowTheme(false)} />
								<motion.div
									initial={{ opacity: 0, y: -4, scale: 0.95 }}
									animate={{ opacity: 1, y: 0, scale: 1 }}
									exit={{ opacity: 0, y: -4, scale: 0.95 }}
									transition={{ duration: 0.15 }}
									className={cn(
										'absolute right-0 top-full mt-2 z-50 w-52 rounded-xl border p-1 shadow-xl',
										'bg-surface',
										'border-default'
									)}
								>
									<p className="text-[10px] font-semibold uppercase tracking-widest text-default-muted px-3 pt-2 pb-1">
										Appearance
									</p>
									{(Object.keys(themeMeta) as ThemeMode[]).map(key => {
										const meta = themeMeta[key]
										return (
											<button
												key={key}
												onClick={() => { setTheme(key); setShowTheme(false) }}
												className={cn(
													'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors',
													theme === key
														? 'bg-blue-50 text-blue-600'
														: 'text-default-primary hover:bg-default-tertiary'
												)}
											>
												<span className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
													{themeIcons[meta.icon]}
												</span>
												<div>
													<p className="text-sm font-medium">{meta.label}</p>
													<p className="text-[10px] text-slate-400">{meta.description}</p>
												</div>
												{theme === key && (
													<motion.div
														layoutId="themeActive"
														className="ml-auto w-1.5 h-1.5 rounded-full"
														style={{ backgroundColor: 'var(--color-primary)' }}
													/>
												)}
											</button>
										)
									})}
								</motion.div>
							</>
						)}
					</AnimatePresence>
				</div>

				{/* Notifications */}
				<div className="relative">
					<button
						onClick={() => setShowNotifications(!showNotifications)}
						className="relative h-9 w-9 rounded-lg flex items-center justify-center transition-colors hover:bg-default-tertiary"
						style={{ color: 'var(--color-text-muted)' }}
					>
						<Bell className="w-4.5 h-4.5" />
						{unreadCount > 0 && (
							<span
								className="absolute top-1 right-1 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center"
								style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-sidebar-logo-text)' }}
							>
								{unreadCount}
							</span>
						)}
					</button>

					<AnimatePresence>
						{showNotifications && (
							<>
								<div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
								<motion.div
									initial={{ opacity: 0, y: -4, scale: 0.95 }}
									animate={{ opacity: 1, y: 0, scale: 1 }}
									exit={{ opacity: 0, y: -4, scale: 0.95 }}
									transition={{ duration: 0.15 }}
									className={cn(
										'absolute right-0 top-full mt-2 z-50 w-80 rounded-xl border shadow-xl',
										'bg-surface',
										'border-default'
									)}
								>
									<div
										className="flex items-center justify-between px-4 py-3 border-b"
										style={{ borderColor: 'var(--color-border)' }}
									>
										<p className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
											Notifications
										</p>
										<button
											onClick={() => setShowNotifications(false)}
											className="text-default-muted hover:text-default-secondary"
										>
											<X className="w-4 h-4" />
										</button>
									</div>
									<div className="max-h-80 overflow-y-auto">
										{notifications.map(n => (
											<div
												key={n.id}
												className="flex items-start gap-3 px-4 py-3 border-b last:border-0 hover:bg-default-tertiary transition-colors cursor-pointer"
												style={{ borderColor: 'var(--color-border-subtle)' }}
											>
												<div
													className="w-2 h-2 rounded-full mt-1.5 shrink-0"
													style={{ backgroundColor: n.unread ? 'var(--color-primary)' : 'var(--color-border)' }}
												/>
												<div>
													<p className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
														{n.title}
													</p>
													<p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
														{n.message}
													</p>
													<p className="text-[10px] mt-1" style={{ color: 'var(--color-text-muted)' }}>
														{n.time}
													</p>
												</div>
											</div>
										))}
									</div>
									<div className="px-4 py-2.5 border-t" style={{ borderColor: 'var(--color-border)' }}>
										<button
											className="text-xs font-medium"
											style={{ color: 'var(--color-primary)' }}
										>
											View all notifications
										</button>
									</div>
								</motion.div>
							</>
						)}
					</AnimatePresence>
				</div>

				{/* Quick Add */}
				<button
					className="hidden md:flex h-9 items-center gap-2 px-4 rounded-lg text-sm font-medium transition-colors shadow-lg"
					style={{
						backgroundColor: 'var(--color-primary)',
						color: 'var(--color-sidebar-logo-text)',
					}}
				>
					<Plus className="w-4 h-4" />
					New
				</button>

				{/* Profile */}
				<DropdownMenu>
					<DropdownTrigger asChild>
						<button
							className="flex items-center gap-2 ml-1 p-1 rounded-xl transition-colors hover:bg-default-tertiary"
						>
							<Avatar name="Admin User" avatar="AU" color="#3b82f6" size="sm" />
							<ChevronDown
								className="w-3 h-3 hidden lg:block"
								style={{ color: 'var(--color-text-muted)' }}
							/>
						</button>
					</DropdownTrigger>
					<DropdownContent align="end">
						<div className="px-3 py-2.5 border-b border-default-subtle">
							<p className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
								Admin User
							</p>
							<p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
								admin@auralis.care
							</p>
						</div>
						<div className="py-1">
							<DropdownItem icon={<User className="w-4 h-4" />}>My Profile</DropdownItem>
							<DropdownItem icon={<Settings className="w-4 h-4" />} onSelect={() => navigate('/settings')}>Settings</DropdownItem>
							<DropdownItem icon={<HelpCircle className="w-4 h-4" />}>Help & Support</DropdownItem>
						</div>
						<DropdownSeparator />
						<DropdownItem icon={<LogOut className="w-4 h-4" />} danger onSelect={handleLogout}>
							Sign Out
						</DropdownItem>
					</DropdownContent>
				</DropdownMenu>
			</div>
		</header>
	)
}
