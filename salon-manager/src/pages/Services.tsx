import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Plus, Clock, DollarSign, Users, Star, MoreHorizontal, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { services, branches } from '@/data/mockData'
import { formatCurrency, cn } from '@/lib/utils'

const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const itemVariants = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } } }

const categories = ['All', ...new Set(services.map(s => s.category))]

export function ServicesPage() {
	const [search, setSearch] = useState('')
	const [catFilter, setCatFilter] = useState('All')
	const [selected, setSelected] = useState<typeof services[0] | null>(null)
	const [showAdd, setShowAdd] = useState(false)

	const filtered = services.filter(s => {
		if (catFilter !== 'All' && s.category !== catFilter) return false
		if (search && !s.name.toLowerCase().includes(search.toLowerCase())) return false
		return true
	})

	const branchName = (id: string) => branches.find(b => b.id === id)?.name || id

	return (
		<motion.div variants={containerVariants} initial="hidden" animate="show" className="p-6 space-y-6">
			<motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
				<div className="relative flex-1 min-w-[200px] max-w-md">
					<Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
					<input type="text" placeholder="Search services..." value={search} onChange={e => setSearch(e.target.value)}
						className="w-full h-10 pl-10 pr-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30" />
				</div>
				<div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
					{categories.map(cat => (
						<button key={cat} onClick={() => setCatFilter(cat)}
							className={cn('px-3 py-1.5 text-xs font-medium rounded-md transition-all', catFilter === cat ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
							{cat}
						</button>
					))}
				</div>
				<Button onClick={() => setShowAdd(true)}><Plus className="w-4 h-4" /> Add Service</Button>
			</motion.div>

			{/* Stats */}
			<motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
				{[
					{ label: 'Total Services', value: services.length, color: '#3b82f6' },
					{ label: 'Categories', value: categories.length - 1, color: '#8b5cf6' },
					{ label: 'Avg Price', value: formatCurrency(Math.round(services.reduce((s, sv) => s + sv.price, 0) / services.length)), color: '#10b981' },
					{ label: 'Total Revenue', value: formatCurrency(services.reduce((s, sv) => s + sv.price * sv.popularity, 0) / 100), color: '#f59e0b' },
				].map((s, i) => (
					<Card key={i} className="p-4">
						<p className="text-xs font-medium text-slate-500 mb-1">{s.label}</p>
						<p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{s.value}</p>
					</Card>
				))}
			</motion.div>

			{/* Service Grid */}
			<motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
				{filtered.map((svc, i) => (
					<motion.div key={svc.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
						whileHover={{ y: -3 }}
						className="rounded-xl border bg-white/90 dark:bg-slate-900/90 border-slate-200/80 dark:border-slate-700/80 shadow-sm transition-all duration-200 cursor-pointer overflow-hidden"
						onClick={() => setSelected(svc)}>
						<div className="h-1" style={{ background: `linear-gradient(90deg, ${svc.color}, ${svc.color}40)` }} />
						<div className="p-5">
							<div className="flex items-start justify-between mb-3">
								<div className="flex-1">
									<p className="font-semibold text-slate-900 dark:text-slate-100">{svc.name}</p>
									<Badge className="mt-1">{svc.category}</Badge>
								</div>
							</div>
							<p className="text-xs text-slate-500 mb-3 line-clamp-2">{svc.description}</p>
							<div className="flex items-center gap-3 mb-3">
								<div className="flex items-center gap-1 text-xs text-slate-500">
									<Clock className="w-3 h-3" /> {svc.duration} min
								</div>
								<div className="flex items-center gap-1 text-xs text-slate-500">
									<DollarSign className="w-3 h-3" /> {formatCurrency(svc.price)}
								</div>
							</div>
							<div>
								<div className="flex items-center justify-between mb-1">
									<span className="text-xs text-slate-400">Popularity</span>
									<span className="text-xs font-medium text-slate-700 dark:text-slate-300">{svc.popularity}%</span>
								</div>
								<div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
									<div className="h-full rounded-full" style={{ width: `${svc.popularity}%`, backgroundColor: svc.color }} />
								</div>
							</div>
							<div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
								<span className="text-xs text-slate-400">{branchName(svc.branch)}</span>
								<span className="text-xs text-slate-400">{svc.staff.length} staff</span>
							</div>
						</div>
					</motion.div>
				))}
			</motion.div>

			{/* Detail Modal */}
			<Modal open={!!selected} onOpenChange={() => setSelected(null)} title="Service Details" size="lg">
				{selected && (
					<div className="space-y-5 mt-2">
						<div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
							<div className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-lg font-bold" style={{ backgroundColor: selected.color }}>
								{selected.name.charAt(0)}
							</div>
							<div>
								<p className="text-lg font-semibold text-slate-900 dark:text-slate-100">{selected.name}</p>
								<Badge className="mt-1">{selected.category}</Badge>
							</div>
						</div>
						<p className="text-sm text-slate-600 dark:text-slate-400">{selected.description}</p>
						<div className="grid grid-cols-3 gap-3">
							<div className="text-center p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
								<Clock className="w-4 h-4 mx-auto text-slate-400 mb-1" />
								<p className="text-lg font-bold text-slate-900 dark:text-slate-100">{selected.duration}</p>
								<p className="text-xs text-slate-400">minutes</p>
							</div>
							<div className="text-center p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
								<DollarSign className="w-4 h-4 mx-auto text-slate-400 mb-1" />
								<p className="text-lg font-bold text-slate-900 dark:text-slate-100">{formatCurrency(selected.price)}</p>
								<p className="text-xs text-slate-400">price</p>
							</div>
							<div className="text-center p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
								<TrendingUp className="w-4 h-4 mx-auto text-slate-400 mb-1" />
								<p className="text-lg font-bold text-slate-900 dark:text-slate-100">{selected.popularity}%</p>
								<p className="text-xs text-slate-400">popularity</p>
							</div>
						</div>
						<div>
							<p className="text-xs font-medium text-slate-400 mb-2">Assigned Staff ({selected.staff.length})</p>
							<div className="flex gap-2">
								{selected.staff.map(id => <Badge key={id}>{id}</Badge>)}
							</div>
						</div>
					</div>
				)}
			</Modal>

			<Modal open={showAdd} onOpenChange={setShowAdd} title="Add New Service" size="lg">
				<div className="space-y-4 mt-2">
					<Input label="Service Name" placeholder="e.g., Signature Facial" />
					<div className="grid grid-cols-2 gap-4">
						<Input label="Duration (minutes)" type="number" placeholder="60" />
						<Input label="Price ($)" type="number" placeholder="120" />
					</div>
					<Select value="sv1" onValueChange={() => {}} options={categories.slice(1).map(c => ({ value: c, label: c }))} placeholder="Select category" />
					<Input label="Description" placeholder="Brief service description..." />
					<div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
						<Button variant="secondary" onClick={() => setShowAdd(false)}>Cancel</Button>
						<Button onClick={() => setShowAdd(false)}>Add Service</Button>
					</div>
				</div>
			</Modal>
		</motion.div>
	)
}
