import { useState } from 'react'
import { motion } from 'framer-motion'
import { Megaphone, Plus, Pin, PinOff, Edit, Trash2, Eye, Calendar, Users, UserCheck, Building2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { announcements } from '@/data/mockData'
import { cn } from '@/lib/utils'

const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const itemVariants = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } } }

const categoryColors: Record<string, string> = {
	promotion: 'bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400',
	news: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-400',
	notice: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
}

const audienceLabels: Record<string, string> = {
	all: 'All Customers',
	VIP: 'VIP Customers',
	staff: 'Staff Only',
}

export function AnnouncementsPage() {
	const [selected, setSelected] = useState<typeof announcements[0] | null>(null)
	const [showCreate, setShowCreate] = useState(false)

	return (
		<motion.div variants={containerVariants} initial="hidden" animate="show" className="p-6 space-y-6">
			<motion.div variants={itemVariants} className="flex items-center justify-between">
				<div>
					<p className="text-xs text-slate-400">{announcements.length} announcements</p>
				</div>
				<Button onClick={() => setShowCreate(true)}><Plus className="w-4 h-4" /> New Announcement</Button>
			</motion.div>

			{/* Stats */}
			<motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
				{[
					{ label: 'Published', value: announcements.filter(a => a.status === 'published').length, color: '#10b981' },
					{ label: 'Draft', value: announcements.filter(a => a.status === 'draft').length, color: '#94a3b8' },
					{ label: 'Scheduled', value: announcements.filter(a => a.status === 'scheduled').length, color: '#3b82f6' },
					{ label: 'Pinned', value: announcements.filter(a => a.pinned).length, color: '#f59e0b' },
				].map((s, i) => (
					<Card key={i} className="p-4">
						<p className="text-xs font-medium text-slate-500 mb-1">{s.label}</p>
						<p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{s.value}</p>
					</Card>
				))}
			</motion.div>

			{/* Announcement List */}
			<motion.div variants={itemVariants} className="space-y-3">
				{announcements.map((ann, i) => (
					<motion.div key={ann.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
						className={cn(
							'relative rounded-xl border bg-white/90 dark:bg-slate-900/90 transition-all duration-200 overflow-hidden cursor-pointer',
							'border-slate-200/80 dark:border-slate-700/80',
							ann.pinned && 'ring-2 ring-amber-400/30'
						)}
						onClick={() => setSelected(ann)}>
						{ann.pinned && (
							<div className="absolute top-0 left-4 w-8 h-0.5 bg-amber-400" />
						)}
						<div className="p-5">
							<div className="flex items-start gap-4">
								<div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0', categoryColors[ann.category] || categoryColors.notice)}>
									<Megaphone className="w-5 h-5" />
								</div>
								<div className="flex-1 min-w-0">
									<div className="flex items-center gap-2 mb-1">
										<p className="font-semibold text-slate-900 dark:text-slate-100">{ann.title}</p>
										{ann.pinned && <Pin className="w-3.5 h-3.5 text-amber-500" />}
									</div>
									<p className="text-sm text-slate-500 line-clamp-2">{ann.content}</p>
									<div className="flex items-center gap-3 mt-3">
										<Badge status={ann.status}>{ann.status}</Badge>
										<span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', categoryColors[ann.category])}>{ann.category}</span>
										<span className="text-xs text-slate-400">{ann.author}</span>
										<span className="text-xs text-slate-400">{ann.createdAt}</span>
										{ann.scheduleAt && <span className="text-xs text-slate-400 flex items-center gap-1"><Calendar className="w-3 h-3" />Scheduled: {ann.scheduleAt}</span>}
									</div>
								</div>
							</div>
						</div>
					</motion.div>
				))}
			</motion.div>

			{/* Create Modal */}
			<Modal open={showCreate} onOpenChange={setShowCreate} title="New Announcement" size="lg">
				<div className="space-y-4 mt-2">
					<Input label="Title" placeholder="Announcement title..." />
					<div>
						<label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 block">Content</label>
						<textarea className="w-full h-28 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 resize-none" placeholder="Write your announcement..." />
					</div>
					<div className="grid grid-cols-2 gap-4">
						<Select value="promotion" onValueChange={() => {}} options={[{ value: 'promotion', label: 'Promotion' }, { value: 'news', label: 'News' }, { value: 'notice', label: 'Notice' }]} placeholder="Category" />
						<Select value="all" onValueChange={() => {}} options={[{ value: 'all', label: 'All Customers' }, { value: 'VIP', label: 'VIP Customers' }, { value: 'staff', label: 'Staff Only' }]} placeholder="Audience" />
					</div>
					<div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
						<Button variant="secondary" onClick={() => setShowCreate(false)}>Save Draft</Button>
						<Button onClick={() => setShowCreate(false)}>Publish Now</Button>
					</div>
				</div>
			</Modal>

			{/* Detail Modal */}
			<Modal open={!!selected} onOpenChange={() => setSelected(null)} title="Announcement Details" size="lg">
				{selected && (
					<div className="space-y-5 mt-2">
						<div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
							<div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', categoryColors[selected.category])}>
								<Megaphone className="w-5 h-5" />
							</div>
							<div>
								<p className="font-semibold text-slate-900 dark:text-slate-100">{selected.title}</p>
								<div className="flex items-center gap-2 mt-1">
									<Badge status={selected.status}>{selected.status}</Badge>
									{selected.pinned && <Pin className="w-3.5 h-3.5 text-amber-500" />}
								</div>
							</div>
						</div>
						<p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{selected.content}</p>
						<div className="grid grid-cols-2 gap-3">
							<div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
								<p className="text-xs text-slate-400">Category</p>
								<p className="text-sm font-medium text-slate-900 dark:text-slate-100 capitalize">{selected.category}</p>
							</div>
							<div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
								<p className="text-xs text-slate-400">Audience</p>
								<p className="text-sm font-medium text-slate-900 dark:text-slate-100">{audienceLabels[selected.audience[0]] || selected.audience.join(', ')}</p>
							</div>
							<div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
								<p className="text-xs text-slate-400">Author</p>
								<p className="text-sm font-medium text-slate-900 dark:text-slate-100">{selected.author}</p>
							</div>
							<div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
								<p className="text-xs text-slate-400">Created</p>
								<p className="text-sm font-medium text-slate-900 dark:text-slate-100">{selected.createdAt}</p>
							</div>
						</div>
					</div>
				)}
			</Modal>
		</motion.div>
	)
}
