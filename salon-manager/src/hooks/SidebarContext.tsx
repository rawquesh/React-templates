import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

interface SidebarContextValue {
	isOpen: boolean
	isMobileOpen: boolean
	toggle: () => void
	toggleMobile: () => void
	closeMobile: () => void
	isMobile: boolean
	isTablet: boolean
}

const SidebarContext = createContext<SidebarContextValue | null>(null)

export function SidebarProvider({ children }: { children: ReactNode }) {
	const [isOpen, setIsOpen] = useState(true)
	const [isMobileOpen, setIsMobileOpen] = useState(false)
	const [isMobile, setIsMobile] = useState(false)
	const [isTablet, setIsTablet] = useState(false)

	useEffect(() => {
		const check = () => {
			setIsMobile(window.innerWidth < 768)
			setIsTablet(window.innerWidth >= 768 && window.innerWidth < 1024)
		}
		check()
		window.addEventListener('resize', check)
		return () => window.removeEventListener('resize', check)
	}, [])

	const toggle = () => setIsOpen(v => !v)
	const toggleMobile = () => setIsMobileOpen(v => !v)
	const closeMobile = () => setIsMobileOpen(false)

	return (
		<SidebarContext.Provider value={{ isOpen, isMobileOpen, toggle, toggleMobile, closeMobile, isMobile, isTablet }}>
			{children}
		</SidebarContext.Provider>
	)
}

export function useSidebar() {
	const ctx = useContext(SidebarContext)
	if (!ctx) throw new Error('useSidebar must be used within SidebarProvider')
	return ctx
}
