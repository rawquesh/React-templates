import * as Dialog from '@radix-ui/react-dialog'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ModalProps {
	open: boolean
	onOpenChange: (open: boolean) => void
	title?: string
	description?: string
	children: React.ReactNode
	size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
}

const sizeMap = {
	sm: 'max-w-md',
	md: 'max-w-lg',
	lg: 'max-w-2xl',
	xl: 'max-w-4xl',
	full: 'max-w-[90vw]',
}

export function Modal({ open, onOpenChange, title, description, children, size = 'md' }: ModalProps) {
	return (
		<Dialog.Root open={open} onOpenChange={onOpenChange}>
			<AnimatePresence>
				{open && (
					<Dialog.Portal forceMount>
						<Dialog.Overlay asChild>
							<motion.div
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								transition={{ duration: 0.2 }}
								className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm"
							/>
						</Dialog.Overlay>
						<Dialog.Content asChild>
							<motion.div
								initial={{ opacity: 0, scale: 0.95, y: 10 }}
								animate={{ opacity: 1, scale: 1, y: 0 }}
								exit={{ opacity: 0, scale: 0.95, y: 10 }}
								transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
								className={cn(
									'fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2',
									'w-full rounded-2xl border shadow-2xl',
									'bg-white dark:bg-slate-900',
									'border-slate-200 dark:border-slate-700',
									'p-6 max-h-[90vh] overflow-y-auto',
									sizeMap[size]
								)}
							>
								<div className="flex items-start justify-between mb-4">
									<div>
										{title && (
											<Dialog.Title className="text-lg font-semibold text-slate-900 dark:text-slate-100">
												{title}
											</Dialog.Title>
										)}
										{description && (
											<Dialog.Description className="text-sm text-slate-500 mt-1">
												{description}
											</Dialog.Description>
										)}
									</div>
									<Dialog.Close className="rounded-lg p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
										<X className="w-4 h-4" />
									</Dialog.Close>
								</div>
								{children}
							</motion.div>
						</Dialog.Content>
					</Dialog.Portal>
				)}
			</AnimatePresence>
		</Dialog.Root>
	)
}
