import { useState, useEffect } from 'react'

export function useMobile(breakpoint = 768) {
	const [isMobile, setIsMobile] = useState(false)

	useEffect(() => {
		const check = () => setIsMobile(window.innerWidth < breakpoint)
		check()
		window.addEventListener('resize', check)
		return () => window.removeEventListener('resize', check)
	}, [breakpoint])

	return isMobile
}

export function useTablet(breakpoint = 1024) {
	const [isTablet, setIsTablet] = useState(false)

	useEffect(() => {
		const check = () => {
			const width = window.innerWidth
			setIsTablet(width >= breakpoint && width < 1280)
		}
		check()
		window.addEventListener('resize', check)
		return () => window.removeEventListener('resize', check)
	}, [breakpoint])

	return isTablet
}

export function useSidebar() {
	const isMobile = useMobile()
	const isTablet = useTablet()

	let defaultCollapsed = false
	if (isMobile) defaultCollapsed = true
	if (isTablet) defaultCollapsed = true

	const [collapsed, setCollapsed] = useState(defaultCollapsed)
	const [mobileOpen, setMobileOpen] = useState(false)

	useEffect(() => {
		setCollapsed(defaultCollapsed)
	}, [defaultCollapsed])

	return { collapsed, setCollapsed, mobileOpen, setMobileOpen, isMobile, isTablet }
}
