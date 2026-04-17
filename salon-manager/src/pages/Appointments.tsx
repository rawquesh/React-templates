import { useState } from 'react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import {
	Search, Filter, Plus, Calendar, Clock, MapPin, MoreHorizontal,
	ChevronRight, CheckCircle, XCircle, UserCheck, AlertTriangle
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Modal } from '@/components/ui/Modal'
import { Select } from '@/components/ui/Select'
import { Input } from '@/components/ui/Input'
import { Table } from '@/components/ui/Table'
import { appointments, branches, staff, services } from '@/data/mockData'
import { formatCurrency, cn } from '@/lib/utils'

const statusIcons: Record<string, React.ReactNode> = {
	completed: <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />,
	cancelled: <XCircle className="w-3.5 h-3.5 text-red-500" />,
	'checked-in': <UserCheck className="w-3.5 h-3.5 text-cyan-500" />,
	'no-show': <AlertTriangle className="w-3.5 h-3.5 text-orange-500" />,
	confirmed: <CheckCircle className="w-3.5 h-3.5 text-blue-500" />,
	pending: <Clock className="w-3.5 h-3.5 text-amber-500" />,
}

const containerVariants = {
	hidden: { opacity: 0 },
	show: { opacity: 1, transition: { staggerChildren: 0.05 } }
}
const itemVariants = {
	hidden: { opacity: 0, y: 10 },
	show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }
}

export function AppointmentsPage() {
	const [filterStatus, setFilterStatus] = useState('all')
	const [filterBranch, setFilterBranch] = useState('all')
	const [searchQuery, setSearchQuery] = useState('')
	const [showCreate, setShowCreate] = useState(false)
	const [selectedAppt, setSelectedAppt] = useState<typeof appointments[0] | null>(null)

	const filtered = appointments.filter(a => {
		if (filterStatus !== 'all' && a.status !== filterStatus) return false
		if (filterBranch !== 'all' && a.branchName !== branches.find(b => b.id === filterBranch)?.name) return false
		if (searchQuery && !a.customerName.toLowerCase().includes(searchQuery.toLowerCase()) && !a.serviceName.toLowerCase().includes(searchQuery.toLowerCase())) return false
		return true
	})

	const now = new Date()
	const todayAppts = filtered.filter(a => a.date === format(now, 'yyyy-MM-dd'))
	const upcomingAppts = filtered.filter(a => a.date > format(now, 'yyyy-MM-dd'))

	const columns = [
		{
			key: 'customer', header: 'Customer',
			render: (a: typeof appointments[0]) => (
				<div className="flex items-center gap-3">
					<Avatar name={a.customerName} avatar={a.customerAvatar} color={a.customerAvatarColor} size="sm" />
					<span className="font-medium text-slate-900 dark:text-slate-100">{a.customerName}</span>
				</div>
			)
		},
		{ key: 'serviceName', header: 'Service', render: (a: typeof appointments[0]) => <span className="text-slate-600">{a.serviceName}</span> },
		{ key: 'staffName', header: 'Staff', render: (a: typeof appointments[0]) => <span className="text-slate-600">{a.staffName}</span> },
		{ key: 'branchName', header: 'Branch', render: (a: typeof appointments[0]) => <span className="text-slate-600">{a.branchName}</span> },
		{ key: 'time', header: 'Time', render: (a: typeof appointments[0]) => (
			<span className="text-slate-500 font-mono text-xs">{a.startTime} – {a.endTime}</span>
		)},
		{ key: 'price', header: 'Amount', render: (a: typeof appointments[0]) => <span className="font-semibold text-slate-900 dark:text-slate-100">{formatCurrency(a.price)}</span> },
		{
			key: 'status', header: 'Status',
			render: (a: typeof appointments[0]) => (
				<div className="flex items-center gap-1.5">
					{statusIcons[a.status]}
					<Badge status={a.status}>{a.status}</Badge>
				</div>
			)
		},
		{
			key: 'actions', header: '',
			render: (a: typeof appointments[0]) => (
				<button onClick={() => setSelectedAppt(a)} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400">
					<MoreHorizontal className="w-4 h-4" />
				</button>
			)
		},
	]

	return (
		<motion.div variants={containerVariants} initial="hidden" animate="show" className="p-6 space-y-6">
			{/* Toolbar */}
			<motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
				<div className="relative flex-1 min-w-[200px] max-w-md">
					<Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
					<input
						type="text"
						placeholder="Search customers or services..."
						value={searchQuery}
						onChange={e => setSearchQuery(e.target.value)}
						className="w-full h-10 pl-10 pr-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
					/>
				</div>
				<Select value={filterStatus} onValueChange={setFilterStatus}
					options={[{ value: 'all', label: 'All Statuses' }, { value: 'pending', label: 'Pending' }, { value: 'confirmed', label: 'Confirmed' }, { value: 'checked-in', label: 'Checked In' }, { value: 'completed', label: 'Completed' }, { value: 'cancelled', label: 'Cancelled' }, { value: 'no-show', label: 'No Show' }]}
				/>
				<Select value={filterBranch} onValueChange={setFilterBranch}
					options={[{ value: 'all', label: 'All Branches' }, ...branches.map(b => ({ value: b.id, label: b.name }))]}
				/>
				<Button onClick={() => setShowCreate(true)}>
					<Plus className="w-4 h-4" /> New Appointment
				</Button>
			</motion.div>

			{/* Summary cards */}
			<motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
				{[
					{ label: 'Today', count: todayAppts.length, color: '#3b82f6' },
					{ label: 'Upcoming', count: upcomingAppts.length, color: '#10b981' },
					{ label: 'Pending', count: filtered.filter(a => a.status === 'pending').length, color: '#f59e0b' },
					{ label: 'Total', count: filtered.length, color: '#8b5cf6' },
				].map((s, i) => (
					<Card key={i} className="p-4">
						<p className="text-xs font-medium text-slate-500 mb-1">{s.label}</p>
						<p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{s.count}</p>
						<div className="mt-2 h-1 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
							<div className="h-full rounded-full" style={{ width: `${Math.min(100, (s.count / 20) * 100)}%`, backgroundColor: s.color }} />
						</div>
					</Card>
				))}
			</motion.div>

			{/* Table */}
			<motion.div variants={itemVariants}>
				<Card padding="none" className="overflow-hidden">
					<Table columns={columns} data={filtered} emptyMessage="No appointments found" />
				</Card>
			</motion.div>

			{/* Create Modal */}
			<Modal open={showCreate} onOpenChange={setShowCreate} title="New Appointment" size="lg">
				<div className="space-y-4 mt-2">
					<div className="grid grid-cols-2 gap-4">
						<Input label="Customer Name" placeholder="Enter customer name" />
						<Input label="Phone Number" placeholder="(415) 555-0000" />
					</div>
					<div className="grid grid-cols-2 gap-4">
						<Select value="sv1" onValueChange={() => {}}
							options={services.map(s => ({ value: s.id, label: s.name }))}
							placeholder="Select service"
						/>
						<Select value="s1" onValueChange={() => {}}
							options={staff.map(s => ({ value: s.id, label: s.name }))}
							placeholder="Select staff"
						/>
					</div>
					<div className="grid grid-cols-2 gap-4">
						<Input label="Date" type="date" />
						<Input label="Time" type="time" />
					</div>
					<div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
						<Button variant="secondary" onClick={() => setShowCreate(false)}>Cancel</Button>
						<Button onClick={() => setShowCreate(false)}>Create Appointment</Button>
					</div>
				</div>
			</Modal>

			{/* Detail Modal */}
			<Modal open={!!selectedAppt} onOpenChange={() => setSelectedAppt(null)} title="Appointment Details" size="lg">
				{selectedAppt && (
					<div className="space-y-5 mt-2">
						<div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
							<Avatar name={selectedAppt.customerName} avatar={selectedAppt.customerAvatar} color={selectedAppt.customerAvatarColor} size="lg" />
							<div>
								<p className="text-lg font-semibold text-slate-900 dark:text-slate-100">{selectedAppt.customerName}</p>
								<Badge status={selectedAppt.status} className="mt-1">{selectedAppt.status}</Badge>
							</div>
						</div>
						<div className="grid grid-cols-2 gap-4">
							<div className="space-y-3">
								{[
									{ label: 'Service', value: selectedAppt.serviceName },
									{ label: 'Staff', value: selectedAppt.staffName },
									{ label: 'Branch', value: selectedAppt.branchName },
								].map(item => (
									<div key={item.label}>
										<p className="text-xs text-slate-400 mb-0.5">{item.label}</p>
										<p className="text-sm font-medium text-slate-900 dark:text-slate-100">{item.value}</p>
									</div>
								))}
							</div>
							<div className="space-y-3">
								{[
									{ label: 'Date', value: selectedAppt.date },
									{ label: 'Time', value: `${selectedAppt.startTime} – ${selectedAppt.endTime}` },
									{ label: 'Amount', value: formatCurrency(selectedAppt.price) },
								].map(item => (
									<div key={item.label}>
										<p className="text-xs text-slate-400 mb-0.5">{item.label}</p>
										<p className="text-sm font-medium text-slate-900 dark:text-slate-100">{item.value}</p>
									</div>
								))}
							</div>
						</div>
						<div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
							<Button variant="danger">Cancel Appointment</Button>
							<Button variant="secondary">Reschedule</Button>
							<Button>Confirm</Button>
						</div>
					</div>
				)}
			</Modal>
		</motion.div>
	)
}
