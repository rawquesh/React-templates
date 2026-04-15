import { createContext, useContext, useState, type ReactNode } from "react";

interface SidebarContextValue {
	isOpen: boolean;
	isMobileOpen: boolean;
	toggle: () => void;
	toggleMobile: () => void;
	closeMobile: () => void;
}

const SidebarContext = createContext<SidebarContextValue | null>(null);

export function SidebarProvider({ children }: { children: ReactNode }) {
	const [isOpen, setIsOpen] = useState(true);
	const [isMobileOpen, setIsMobileOpen] = useState(false);

	const toggle = () => setIsOpen((v) => !v);
	const toggleMobile = () => setIsMobileOpen((v) => !v);
	const closeMobile = () => setIsMobileOpen(false);

	return (
		<SidebarContext.Provider value={{ isOpen, isMobileOpen, toggle, toggleMobile, closeMobile }}>
			{children}
		</SidebarContext.Provider>
	);
}

export function useSidebar() {
	const ctx = useContext(SidebarContext);
	if (!ctx) throw new Error("useSidebar must be used within SidebarProvider");
	return ctx;
}
