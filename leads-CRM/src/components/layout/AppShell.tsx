import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

interface AppShellProps {
	children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
	return (
		<div className="flex h-screen overflow-hidden bg-[var(--color-bg)]">
			<Sidebar />
			<div className="flex flex-col flex-1 min-w-0 overflow-hidden">
				<Header />
				<main className="flex-1 overflow-y-auto">
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.3 }}
						className="h-full"
					>
						{children}
					</motion.div>
				</main>
			</div>
		</div>
	);
}
