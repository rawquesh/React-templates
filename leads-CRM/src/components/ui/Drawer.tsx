import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "./Button";

interface DrawerProps {
	isOpen: boolean;
	onClose: () => void;
	title?: string;
	children: ReactNode;
	width?: string;
	footer?: ReactNode;
}

export function Drawer({
	isOpen,
	onClose,
	title,
	children,
	width = "480px",
	footer,
}: DrawerProps) {
	useEffect(() => {
		const handler = (e: KeyboardEvent) => {
			if (e.key === "Escape") onClose();
		};
		document.addEventListener("keydown", handler);
		return () => document.removeEventListener("keydown", handler);
	}, [onClose]);

	useEffect(() => {
		document.body.style.overflow = isOpen ? "hidden" : "";
		return () => { document.body.style.overflow = ""; };
	}, [isOpen]);

	return (
		<AnimatePresence>
			{isOpen && (
				<div className="fixed inset-0 z-50 flex">
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="absolute inset-0 bg-black/30 backdrop-blur-sm"
						onClick={onClose}
					/>
					<motion.div
						initial={{ x: "100%" }}
						animate={{ x: 0 }}
						exit={{ x: "100%" }}
						transition={{ type: "spring", damping: 30, stiffness: 300 }}
						className="relative ml-auto bg-[var(--color-surface)] border-l border-[var(--color-border)] shadow-xl flex flex-col"
						style={{ width, maxWidth: "100vw" }}
					>
						{title && (
							<div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)] flex-shrink-0">
								<h2 className="text-lg font-semibold text-[var(--color-text-primary)]">{title}</h2>
								<Button variant="ghost" size="sm" onClick={onClose} icon={<X size={16} />} />
							</div>
						)}
						<div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
						{footer && (
							<div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[var(--color-border)] flex-shrink-0">
								{footer}
							</div>
						)}
					</motion.div>
				</div>
			)}
		</AnimatePresence>
	);
}
