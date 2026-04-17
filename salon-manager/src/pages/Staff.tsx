import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Plus, Star, Clock, DollarSign, Users, MoreHorizontal, Phone, Mail } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { staff, branches } from '@/data/mockData'
import { formatCurrency, cn } from '@/lib/utils'

const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const itemVariants = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } } }

const roleColors: Record<string, string> = {
	'Senior Stylist': '#3b82f6', 'Skin Therapist': '#10b981', 'Medical Aesthetician': '#8b5cf6',
	'Wellness Therapist': '#f59e0b', 'Receptionist': '#06b6d4', 'Dental Hygienist': '#f97316',
	'Hair Stylist': '#ec4899', 'Hairdresser': '#14b8a6', 'Spa Therapist': '#84cc16', 'Laser Technician': '#a78bfa'
}

export function StaffPage() {
	const [search, setSearch] = useState('')
	const [roleFilter, setRoleFilter] = useState('all')
	const [selected, setSelected] = useState<typeof staff[0] | null>(null)
	const [showAdd, setShowAdd] = useState(false)

	const filtered = staff.filter(s => {
		if (roleFilter !== 'all' && s.role !== roleFilter) return false
		if (search && !s.name.toLowerCase().includes(search.toLowerCase())) return false
		return true
	})

	const roles = [...new Set(staff.map(s => s.role))]
	const branchName = (id: string) => branches.find(b => b.id === id)?.name || id

	return (
		<motion.div variants={containerVariants} initial="hidden" animate="show" className="p-6 space-y-6">
			<motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
				<div className="relative flex-1 min-w-[200px] max-w-md">
					<Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
					<input type="text" placeholder="Search staff..." value={search} onChange={e => setSearch(e.target.value)}
						className="w-full h-10 pl-10 pr-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30" />
				</div>
				<Select value={roleFilter} onValueChange={setRoleFilter}
					options={[{ value: 'all', label: 'All Roles' }, ...roles.map(r => ({ value: r, label: r }))]} />
				<Button onClick={() => setShowAdd(true)}><Plus className="w-4 h-4" /> Add Staff</Button>
			</motion.div>

			{/* Staff Grid */}
			<motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
				{filtered.map((member, i) => (
					<motion.div key={member.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
						whileHover={{ y: -3 }}
						className={cn('rounded-xl border bg-white/90 dark:bg-slate-900/90 border-slate-200/80 dark:border-slate-700/80 shadow-sm transition-all duration-200 cursor-pointer overflow-hidden')}
						onClick={() => setSelected(member)}>
						<div className="h-1" style={{ background: `linear-gradient(90deg, ${roleColors[member.role] || '#3b82f6'}, ${roleColors[member.role] || '#3b82f6'}40)` }} />
						<div className="p-5">
							<div className="flex items-start gap-3 mb-4">
								<Avatar name={member.name} avatar={member.avatar} color={member.avatarColor} size="lg" />
								<div className="flex-1 min-w-0">
									<p className="font-semibold text-slate-900 dark:text-slate-100 truncate">{member.name}</p>
									<p className="text-xs text-slate-500 mt-0.5">{member.role}</p>
									<Badge status={member.status} className="mt-1.5">{member.status}</Badge>
								</div>
							</div>
							<div className="space-y-2">
								<div className="flex items-center justify-between">
									<div className="flex items-center gap-1">
										<Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
										<span className="text-sm font-medium text-slate-900 dark:text-slate-100">{member.rating}</span>
									</div>
									<span className="text-xs text-slate-400">{member.reviews} reviews</span>
								</div>
								<div className="flex items-center justify-between text-xs text-slate-500">
									<span>Today: {member.appointmentsToday} appts</span>
									<span>{branchName(member.branch)}</span>
								</div>
								{member.specialty.length > 0 && (
									<div className="flex flex-wrap gap-1 pt-1">
										{member.specialty.slice(0, 2).map(s => (
											<span key={s} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">{s}</span>
										))}
									</div>
								)}
							</div>
						</div>
					</motion.div>
				))}
			</motion.div>

			{/* Detail Modal */}
			<Modal open={!!selected} onOpenChange={() => setSelected(null)} title="Staff Profile" size="lg">
				{selected && (
					<div className="space-y-5 mt-2">
						<div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
							<Avatar name={selected.name} avatar={selected.avatar} color={selected.avatarColor} size="xl" />
							<div>
								<p className="text-lg font-semibold text-slate-900 dark:text-slate-100">{selected.name}</p>
								<p className="text-sm text-slate-500">{selected.role} · {branchName(selected.branch)}</p>
								<div className="flex items-center gap-3 mt-2">
									<Badge status={selected.status}>{selected.status}</Badge>
									<div className="flex items-center gap-1">
										<Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
										<span className="text-sm font-medium">{selected.rating}</span>
										<span className="text-xs text-slate-400">({selected.reviews})</span>
									</div>
								</div>
							</div>
						</div>
						<div className="grid grid-cols-3 gap-3">
							{[{ icon: <DollarSign className="w-4 h-4" />, label: 'Today Revenue', value: formatCurrency(selected.revenue) }, { icon: <Clock className="w-4 h-4" />, label: 'Today Appointments', value: selected.appointmentsToday }, { icon: <Users className="w-4 h-4" />, label: 'Reviews', value: selected.reviews }].map(item => (
								<div key={item.label} className="text-center p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
									<div className="text-slate-400 flex justify-center mb-1">{item.icon}</div>
									<p className="text-lg font-bold text-slate-900 dark:text-slate-100">{item.value}</p>
									<p className="text-xs text-slate-400">{item.label}</p>
								</div>
							))}
						</div>
						<div className="grid grid-cols-2 gap-3">
							<div className="flex items-center gap-2 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
								<Mail className="w-4 h-4 text-slate-400" /><span className="text-sm text-slate-700 dark:text-slate-300">{selected.email}</span>
							</div>
							<div className="flex items-center gap-2 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
								<Phone className="w-4 h-4 text-slate-400" /><span className="text-sm text-slate-700 dark:text-slate-300">{selected.phone}</span>
							</div>
						</div>
						{selected.specialty.length > 0 && (
							<div>
								<p className="text-xs font-medium text-slate-400 mb-2">Specialties</p>
								<div className="flex flex-wrap gap-2">
									{selected.specialty.map(s => <Badge key={s}>{s}</Badge>)}
								</div>
							</div>
						)}
					</div>
				)}
			</Modal>

			<Modal open={showAdd} onOpenChange={setShowAdd} title="Add New Staff Member" size="lg">
				<div className="space-y-4 mt-2">
					<div className="grid grid-cols-2 gap-4">
						<Input label="Full Name" placeholder="Enter name" />
						<Input label="Email" type="email" placeholder="email@example.com" />
					</div>
					<div className="grid grid-cols-2 gap-4">
						<Input label="Phone" placeholder="(415) 555-0000" />
						<Select value="s1" onValueChange={() => {}} options={branches.map(b => ({ value: b.id, label: b.name }))} placeholder="Select branch" />
					</div>
					<Select value="s1" onValueChange={() => {}} options={[{ value: 'stylist', label: 'Stylist' }, { value: 'therapist', label: 'Therapist' }, { value: 'receptionist', label: 'Receptionist' }]} placeholder="Select role" />
					<div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
						<Button variant="secondary" onClick={() => setShowAdd(false)}>Cancel</Button>
						<Button onClick={() => setShowAdd(false)}>Add Staff Member</Button>
					</div>
				</div>
			</Modal>
		</motion.div>
	)
}
