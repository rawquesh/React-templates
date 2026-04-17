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
