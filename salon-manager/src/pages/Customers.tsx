import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Plus, MoreHorizontal, Mail, Phone, MapPin, Star, DollarSign, Calendar, UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Modal } from '@/components/ui/Modal'
import { Table } from '@/components/ui/Table'
import { Input } from '@/components/ui/Input'
import { customers } from '@/data/mockData'
import { formatCurrency, cn } from '@/lib/utils'

const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const itemVariants = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } } }

export function CustomersPage() {
	const [filter, setFilter] = useState('all')
	const [search, setSearch] = useState('')
	const [selected, setSelected] = useState<typeof customers[0] | null>(null)

	const filtered = customers.filter(c => {
		if (filter !== 'all' && !c.tags.includes(filter)) return false
		if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false
		return true
	})

	const columns = [
		{
			key: 'name', header: 'Customer',
			render: (c: typeof customers[0]) => (
				<div className="flex items-center gap-3">
					<Avatar name={c.name} avatar={c.avatar} color={c.avatarColor} size="sm" />
					<div>
						<p className="font-medium text-slate-900 dark:text-slate-100">{c.name}</p>
						<p className="text-xs text-slate-400">{c.email}</p>
					</div>
				</div>
			)
		},
		{ key: 'phone', header: 'Phone', render: (c: typeof customers[0]) => <span className="text-slate-600">{c.phone}</span> },
		{ key: 'branch', header: 'Branch', render: (c: typeof customers[0]) => <span className="text-slate-600">{c.branch}</span> },
		{
			key: 'tags', header: 'Tags',
			render: (c: typeof customers[0]) => (
				<div className="flex gap-1">
					{c.tags.map(tag => <Badge key={tag} status={tag}>{tag}</Badge>)}
					<Badge status={c.membership}>{c.membership}</Badge>
				</div>
			)
		},
		{ key: 'visits', header: 'Visits', render: (c: typeof customers[0]) => <span className="font-medium text-slate-900 dark:text-slate-100">{c.visits}</span> },
		{ key: 'totalSpend', header: 'Total Spend', render: (c: typeof customers[0]) => <span className="font-semibold text-slate-900 dark:text-slate-100">{formatCurrency(c.totalSpend)}</span> },
		{ key: 'lastVisit', header: 'Last Visit', render: (c: typeof customers[0]) => <span className="text-slate-500 text-xs">{c.lastVisit}</span> },
		{
			key: 'status', header: 'Status',
			render: (c: typeof customers[0]) => <Badge status={c.status}>{c.status}</Badge>
		},
		{
			key: 'actions', header: '',
			render: (c: typeof customers[0]) => (
				<button onClick={() => setSelected(c)} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400">
					<MoreHorizontal className="w-4 h-4" />
				</button>
			)
		},
	]

	const tagCounts = { all: customers.length, VIP: customers.filter(c => c.tags.includes('VIP')).length, Regular: customers.filter(c => c.tags.includes('Regular')).length, New: customers.filter(c => c.tags.includes('New')).length, 'Follow-up': customers.filter(c => c.tags.includes('Follow-up')).length }

	return (
		<motion.div variants={containerVariants} initial="hidden" animate="show" className="p-6 space-y-6">
			<motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
				<div className="relative flex-1 min-w-[200px] max-w-md">
					<Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
					<input type="text" placeholder="Search customers..." value={search} onChange={e => setSearch(e.target.value)}
						className="w-full h-10 pl-10 pr-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30" />
				</div>
				<div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
					{Object.entries(tagCounts).map(([tag, count]) => (
						<button key={tag} onClick={() => setFilter(tag)}
							className={cn('px-3 py-1.5 text-xs font-medium rounded-md transition-all', filter === tag ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
							{tag === 'all' ? 'All' : tag} <span className="ml-1 text-slate-400">{count}</span>
						</button>
					))}
				</div>
				<Button><Plus className="w-4 h-4" /> Add Customer</Button>
			</motion.div>

			<motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
				{[
					{ label: 'Total Customers', value: customers.length, color: '#3b82f6' },
					{ label: 'VIP Clients', value: customers.filter(c => c.tags.includes('VIP')).length, color: '#8b5cf6' },
					{ label: 'New This Month', value: customers.filter(c => c.tags.includes('New')).length, color: '#10b981' },
					{ label: 'Total Revenue', value: formatCurrency(customers.reduce((s, c) => s + c.totalSpend, 0)), color: '#f59e0b' },
				].map((s, i) => (
					<Card key={i} className="p-4">
						<p className="text-xs font-medium text-slate-500 mb-1">{s.label}</p>
						<p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{s.value}</p>
					</Card>
				))}
			</motion.div>

			<motion.div variants={itemVariants}>
				<Card padding="none" className="overflow-hidden">
					<Table columns={columns} data={filtered} />
				</Card>
			</motion.div>

			<Modal open={!!selected} onOpenChange={() => setSelected(null)} title="Customer Profile" size="lg">
				{selected && (
					<div className="space-y-5 mt-2">
						<div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
							<Avatar name={selected.name} avatar={selected.avatar} color={selected.avatarColor} size="xl" />
							<div>
								<p className="text-lg font-semibold text-slate-900 dark:text-slate-100">{selected.name}</p>
								<p className="text-sm text-slate-500">{selected.email}</p>
								<div className="flex gap-1 mt-2">
									{selected.tags.map(tag => <Badge key={tag} status={tag}>{tag}</Badge>)}
									<Badge status={selected.membership}>{selected.membership}</Badge>
								</div>
							</div>
						</div>
						<div className="grid grid-cols-2 gap-4">
							{[{ icon: <Phone className="w-4 h-4" />, label: 'Phone', value: selected.phone }, { icon: <MapPin className="w-4 h-4" />, label: 'Branch', value: selected.branch }, { icon: <Calendar className="w-4 h-4" />, label: 'Last Visit', value: selected.lastVisit }, { icon: <DollarSign className="w-4 h-4" />, label: 'Total Spend', value: formatCurrency(selected.totalSpend) }].map(item => (
								<div key={item.label} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
									<div className="text-slate-400">{item.icon}</div>
									<div><p className="text-xs text-slate-400">{item.label}</p><p className="text-sm font-medium text-slate-900 dark:text-slate-100">{item.value}</p></div>
								</div>
							))}
						</div>
						{selected.notes && (
							<div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40">
								<p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1">Notes</p>
								<p className="text-sm text-amber-800 dark:text-amber-300">{selected.notes}</p>
							</div>
						)}
					</div>
				)}
			</Modal>
		</motion.div>
	)
}
