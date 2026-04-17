import { Outlet } from 'react-router-dom'
import { Sidebar, MobileMenuButton } from './Sidebar'
import { Header } from './Header'
import { useSidebar } from '@/hooks/useMobile'
import { cn } from '@/lib/utils'
import { useTheme } from '@/theme/themeContext'

export function DashboardLayout() {
	const { collapsed, isMobile } = useSidebar()
	const { tokens } = useTheme()

	return (
		<div className="flex h-screen overflow-hidden">
			{/* Sidebar */}
			<Sidebar />

			{/* Main content */}
			<div className={cn('flex-1 flex flex-col min-w-0', tokens.main.bg)}>
				{/* Header */}
				<div className="flex items-center gap-3">
					<MobileMenuButton />
					<div className="flex-1">
						<Header />
					</div>
				</div>

				{/* Page content */}
				<main className="flex-1 overflow-y-auto relative z-10">
					<Outlet />
				</main>
			</div>
		</div>
	)
}
