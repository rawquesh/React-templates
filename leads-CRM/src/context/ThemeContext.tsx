import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { branding } from "@/config/branding";
import type { ThemeId } from "@/config/theme";

interface ThemeContextValue {
	theme: ThemeId;
	setTheme: (theme: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
	const [theme, setThemeState] = useState<ThemeId>(
		() => (branding.defaultTheme as ThemeId) || "theme1"
	);

	useEffect(() => {
		document.documentElement.className = `theme-${theme}`;
	}, [theme]);

	const setTheme = (newTheme: ThemeId) => {
		setThemeState(newTheme);
	};

	return (
		<ThemeContext.Provider value={{ theme, setTheme }}>
			{children}
		</ThemeContext.Provider>
	);
}

export function useTheme() {
	const ctx = useContext(ThemeContext);
	if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
	return ctx;
}
