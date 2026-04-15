import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "./Button";

interface ModalProps {
	isOpen: boolean;
	onClose: () => void;
	title?: string;
	children: ReactNode;
	size?: "sm" | "md" | "lg" | "xl";
	footer?: ReactNode;
}

const sizeClasses = {
	sm: "max-w-sm",
	md: "max-w-lg",
	lg: "max-w-2xl",
	xl: "max-w-4xl",
};

export function Modal({
	isOpen,
	onClose,
	title,
	children,
	size = "md",
	footer,
}: ModalProps) {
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
				<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.2 }}
						className="absolute inset-0 bg-black/30 backdrop-blur-sm"
						onClick={onClose}
					/>
					<motion.div
						initial={{ opacity: 0, scale: 0.95, y: 10 }}
						animate={{ opacity: 1, scale: 1, y: 0 }}
						exit={{ opacity: 0, scale: 0.95, y: 10 }}
						transition={{ duration: 0.2 }}
						className={[
							"relative w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-xl",
							"max-h-[90vh] flex flex-col",
							sizeClasses[size],
						].join(" ")}
					>
						{title && (
							<div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)]">
								<h2 className="text-lg font-semibold text-[var(--color-text-primary)]">{title}</h2>
								<Button variant="ghost" size="sm" onClick={onClose} icon={<X size={16} />} />
							</div>
						)}
						<div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
						{footer && (
							<div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[var(--color-border)]">
								{footer}
							</div>
						)}
					</motion.div>
				</div>
			)}
		</AnimatePresence>
	);
}
