import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import { themeTokens, type ThemeMode } from './themeTokens'

interface ThemeContextType {
	theme: ThemeMode
	setTheme: (theme: ThemeMode) => void
	tokens: typeof themeTokens['dark-sidebar']
}

const ThemeContext = createContext<ThemeContextType | null>(null)

const STORAGE_KEY = 'auralis-theme'

export function ThemeProvider({ children }: { children: ReactNode }) {
	const [theme, setThemeState] = useState<ThemeMode>(() => {
		return (localStorage.getItem(STORAGE_KEY) as ThemeMode) || 'dark-sidebar'
	})

	useEffect(() => {
		const root = document.documentElement
		root.className = `theme-${theme}`
	}, [theme])

	const setTheme = useCallback((newTheme: ThemeMode) => {
		setThemeState(newTheme)
		localStorage.setItem(STORAGE_KEY, newTheme)
	}, [])

	const tokens = themeTokens[theme]

	return (
		<ThemeContext.Provider value={{ theme, setTheme, tokens }}>
			{children}
		</ThemeContext.Provider>
	)
}

export function useTheme() {
	const ctx = useContext(ThemeContext)
	if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
	return ctx
}

export { type ThemeMode }
