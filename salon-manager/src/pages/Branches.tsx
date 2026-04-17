import { useState } from 'react'
import { motion } from 'framer-motion'
import { Building2, MapPin, Phone, Mail, Users, DollarSign, BarChart3, Plus, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { branches, reportData } from '@/data/mockData'
import { formatCurrency, cn } from '@/lib/utils'

const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const itemVariants = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } } }

export function BranchesPage() {
	const [selected, setSelected] = useState<typeof branches[0] | null>(null)
	const [showAdd, setShowAdd] = useState(false)

	return (
		<motion.div variants={containerVariants} initial="hidden" animate="show" className="p-6 space-y-6">
			<motion.div variants={itemVariants} className="flex items-center justify-between">
				<div>
					<p className="text-xs text-slate-400">{branches.length} locations</p>
				</div>
				<Button onClick={() => setShowAdd(true)}><Plus className="w-4 h-4" /> Add Branch</Button>
			</motion.div>

			<motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
				{branches.map((branch, i) => {
					const perf = reportData.branchPerformance.find(p => p.name === branch.name) || { revenue: 0, bookings: 0, utilization: 0 }
					return (
						<motion.div key={branch.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
							whileHover={{ y: -3 }}
							className="rounded-xl border bg-white/90 dark:bg-slate-900/90 border-slate-200/80 dark:border-slate-700/80 shadow-sm transition-all duration-200 cursor-pointer overflow-hidden"
							onClick={() => setSelected(branch)}>
							<div className="h-2" style={{ background: `linear-gradient(90deg, ${branch.color}, ${branch.color}60)` }} />
							<div className="p-5">
								<div className="flex items-start justify-between mb-4">
									<div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold" style={{ backgroundColor: branch.color }}>
										<Building2 className="w-5 h-5" />
									</div>
									<Badge status="active">Active</Badge>
								</div>
								<p className="font-semibold text-slate-900 dark:text-slate-100 mb-1">{branch.name}</p>
								<p className="text-xs text-slate-400 mb-4 flex items-center gap-1"><MapPin className="w-3 h-3" />{branch.address}</p>
								<div className="space-y-2">
									<div className="flex items-center justify-between">
										<span className="text-xs text-slate-400">Revenue</span>
										<span className="text-sm font-semibold text-slate-900 dark:text-slate-100">{formatCurrency(perf.revenue)}</span>
									</div>
									<div className="flex items-center justify-between">
										<span className="text-xs text-slate-400">Bookings</span>
										<span className="text-sm font-semibold text-slate-900 dark:text-slate-100">{perf.bookings}</span>
									</div>
									<div className="flex items-center justify-between">
										<span className="text-xs text-slate-400">Staff</span>
										<span className="text-sm font-semibold text-slate-900 dark:text-slate-100">{branch.staffCount}</span>
									</div>
									<div>
										<div className="flex items-center justify-between mb-1">
											<span className="text-xs text-slate-400">Utilization</span>
											<span className="text-xs font-medium text-slate-700 dark:text-slate-300">{perf.utilization}%</span>
										</div>
										<div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
											<div className="h-full rounded-full" style={{ width: `${perf.utilization}%`, backgroundColor: branch.color }} />
										</div>
									</div>
								</div>
							</div>
						</motion.div>
					)
				})}
			</motion.div>

			{/* Branch Comparison */}
			<motion.div variants={itemVariants}>
				<Card className="p-5">
					<h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">Branch Comparison</h3>
					<div className="space-y-4">
						{branches.map(branch => {
							const perf = reportData.branchPerformance.find(p => p.name === branch.name) || { revenue: 0, bookings: 0, utilization: 0 }
							const maxRevenue = Math.max(...reportData.branchPerformance.map(p => p.revenue))
							return (
								<div key={branch.id} className="space-y-1.5">
									<div className="flex items-center justify-between">
										<div className="flex items-center gap-2">
											<div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: branch.color }} />
											<span className="text-sm font-medium text-slate-900 dark:text-slate-100">{branch.name}</span>
										</div>
										<span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{formatCurrency(perf.revenue)}</span>
									</div>
									<div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
										<motion.div initial={{ width: 0 }} animate={{ width: `${(perf.revenue / maxRevenue) * 100}%` }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
											className="h-full rounded-full" style={{ backgroundColor: branch.color }} />
									</div>
								</div>
							)
						})}
					</div>
				</Card>
			</motion.div>

			<Modal open={!!selected} onOpenChange={() => setSelected(null)} title="Branch Details" size="lg">
				{selected && (
					<div className="space-y-5 mt-2">
						<div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
							<div className="w-14 h-14 rounded-xl flex items-center justify-center text-white" style={{ backgroundColor: selected.color }}>
								<Building2 className="w-7 h-7" />
							</div>
							<div>
								<p className="text-lg font-semibold text-slate-900 dark:text-slate-100">{selected.name}</p>
								<Badge status="active" className="mt-1">Active</Badge>
							</div>
						</div>
						<div className="grid grid-cols-2 gap-4">
							{[{ icon: <MapPin className="w-4 h-4" />, label: 'Address', value: selected.address }, { icon: <Phone className="w-4 h-4" />, label: 'Phone', value: selected.phone }, { icon: <Mail className="w-4 h-4" />, label: 'Email', value: selected.email }, { icon: <Users className="w-4 h-4" />, label: 'Manager', value: selected.manager }].map(item => (
								<div key={item.label} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
									<div className="text-slate-400">{item.icon}</div>
									<div><p className="text-xs text-slate-400">{item.label}</p><p className="text-sm font-medium text-slate-900 dark:text-slate-100">{item.value}</p></div>
								</div>
							))}
						</div>
					</div>
				)}
			</Modal>

			<Modal open={showAdd} onOpenChange={setShowAdd} title="Add New Branch" size="lg">
				<div className="space-y-4 mt-2">
					<Input label="Branch Name" placeholder="e.g., Westside Studio" />
					<Input label="Address" placeholder="Full street address" />
					<div className="grid grid-cols-2 gap-4">
						<Input label="Phone" placeholder="(415) 555-0000" />
						<Input label="Email" type="email" placeholder="branch@auralis.care" />
					</div>
					<Input label="Branch Manager" placeholder="Manager name" />
					<div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
						<Button variant="secondary" onClick={() => setShowAdd(false)}>Cancel</Button>
						<Button onClick={() => setShowAdd(false)}>Add Branch</Button>
					</div>
				</div>
			</Modal>
		</motion.div>
	)
}
