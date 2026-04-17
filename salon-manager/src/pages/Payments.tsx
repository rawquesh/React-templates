import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, DollarSign, CreditCard, Banknote, AlertTriangle, CheckCircle, Clock, MoreHorizontal, Download, TrendingUp } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Modal } from '@/components/ui/Modal'
import { Table } from '@/components/ui/Table'
import { Select } from '@/components/ui/Select'
import { ChartContainer } from '@/components/ui/ChartContainer'
import { payments } from '@/data/mockData'
import { formatCurrency, cn } from '@/lib/utils'

const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const itemVariants = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } } }

const methodIcons: Record<string, React.ReactNode> = {
	card: <CreditCard className="w-3.5 h-3.5 text-blue-500" />,
	cash: <Banknote className="w-3.5 h-3.5 text-emerald-500" />,
}

const statusIcons: Record<string, React.ReactNode> = {
	paid: <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />,
	pending: <Clock className="w-3.5 h-3.5 text-amber-500" />,
	overdue: <AlertTriangle className="w-3.5 h-3.5 text-red-500" />,
}

export function PaymentsPage() {
	const [filterStatus, setFilterStatus] = useState('all')
	const [filterMethod, setFilterMethod] = useState('all')
	const [search, setSearch] = useState('')
	const [selected, setSelected] = useState<typeof payments[0] | null>(null)

	const filtered = payments.filter(p => {
		if (filterStatus !== 'all' && p.status !== filterStatus) return false
		if (filterMethod !== 'all' && p.method !== filterMethod) return false
		if (search && !p.customerName.toLowerCase().includes(search.toLowerCase())) return false
		return true
	})

	const totalRevenue = payments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0)
	const pendingRevenue = payments.filter(p => p.status === 'pending').reduce((s, p) => s + p.amount, 0)
	const overdueRevenue = payments.filter(p => p.status === 'overdue').reduce((s, p) => s + p.amount, 0)

	const methodData = [
		{ name: 'Card', value: payments.filter(p => p.method === 'card').reduce((s, p) => s + p.amount, 0), color: '#3b82f6' },
		{ name: 'Cash', value: payments.filter(p => p.method === 'cash').reduce((s, p) => s + p.amount, 0), color: '#10b981' },
	]

	const monthlyData = [
		{ month: 'Jan', revenue: 52000 }, { month: 'Feb', revenue: 58000 }, { month: 'Mar', revenue: 63000 },
		{ month: 'Apr', revenue: 67000 }, { month: 'May', revenue: 72000 }, { month: 'Jun', revenue: 69000 },
	]

	const columns = [
		{ key: 'invoice', header: 'Invoice', render: (p: typeof payments[0]) => <span className="font-mono text-xs text-slate-500">{p.invoice}</span> },
		{ key: 'customerName', header: 'Customer', render: (p: typeof payments[0]) => <span className="font-medium text-slate-900 dark:text-slate-100">{p.customerName}</span> },
		{ key: 'amount', header: 'Amount', render: (p: typeof payments[0]) => <span className="font-semibold text-slate-900 dark:text-slate-100">{formatCurrency(p.amount)}</span> },
		{ key: 'method', header: 'Method', render: (p: typeof payments[0]) => (
			<div className="flex items-center gap-1.5">{methodIcons[p.method]}<span className="text-slate-600 capitalize">{p.method}</span></div>
		)},
		{ key: 'branch', header: 'Branch', render: (p: typeof payments[0]) => <span className="text-slate-600">{p.branch}</span> },
		{ key: 'date', header: 'Date', render: (p: typeof payments[0]) => <span className="text-slate-500 text-xs">{p.date}</span> },
		{ key: 'status', header: 'Status', render: (p: typeof payments[0]) => (
			<div className="flex items-center gap-1.5">{statusIcons[p.status]}<Badge status={p.status}>{p.status}</Badge></div>
		)},
		{ key: 'actions', header: '', render: (p: typeof payments[0]) => (
			<button onClick={() => setSelected(p)} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"><MoreHorizontal className="w-4 h-4" /></button>
		)},
	]

	return (
		<motion.div variants={containerVariants} initial="hidden" animate="show" className="p-6 space-y-6">
			<motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
				<div className="relative flex-1 min-w-[200px] max-w-md">
					<Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
					<input type="text" placeholder="Search payments..." value={search} onChange={e => setSearch(e.target.value)}
						className="w-full h-10 pl-10 pr-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30" />
				</div>
				<Select value={filterStatus} onValueChange={setFilterStatus} options={[{ value: 'all', label: 'All Status' }, { value: 'paid', label: 'Paid' }, { value: 'pending', label: 'Pending' }, { value: 'overdue', label: 'Overdue' }]} />
				<Select value={filterMethod} onValueChange={setFilterMethod} options={[{ value: 'all', label: 'All Methods' }, { value: 'card', label: 'Card' }, { value: 'cash', label: 'Cash' }]} />
				<Button variant="outline"><Download className="w-4 h-4" /> Export</Button>
			</motion.div>

			<motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
				{[
					{ label: 'Total Revenue', value: formatCurrency(totalRevenue), color: '#10b981', icon: <DollarSign className="w-4.5 h-4.5" /> },
					{ label: 'Pending', value: formatCurrency(pendingRevenue), color: '#f59e0b', icon: <Clock className="w-4.5 h-4.5" /> },
					{ label: 'Overdue', value: formatCurrency(overdueRevenue), color: '#ef4444', icon: <AlertTriangle className="w-4.5 h-4.5" /> },
					{ label: 'Transactions', value: payments.length, color: '#3b82f6', icon: <CreditCard className="w-4.5 h-4.5" /> },
				].map((s, i) => (
					<Card key={i} className="p-4">
						<div className="flex items-center justify-between mb-2">
							<p className="text-xs font-medium text-slate-500">{s.label}</p>
							<div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${s.color}15`, color: s.color }}>{s.icon}</div>
						</div>
						<p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{s.value}</p>
					</Card>
				))}
			</motion.div>

			<motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				<ChartContainer title="Revenue Trend" subtitle="Monthly overview" className="lg:col-span-2">
					<ResponsiveContainer width="100%" height={220}>
						<BarChart data={monthlyData} barCategoryGap="30%">
							<CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
							<XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
							<YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
							<Tooltip content={({ active, payload, label }) => active && payload?.length ? (
								<div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 shadow-lg text-xs">
									<p className="font-medium text-slate-900 dark:text-slate-100">{label}</p>
									<p className="text-slate-500">Revenue: <span className="font-medium">${payload[0].value?.toLocaleString()}</span></p>
								</div>
							) : null} />
							<Bar dataKey="revenue" fill="#10b981" radius={[4, 4, 0, 0]} name="Revenue" opacity={0.8} />
						</BarChart>
					</ResponsiveContainer>
				</ChartContainer>
				<ChartContainer title="Payment Methods" subtitle="Distribution">
					<div className="flex items-center gap-4">
						<PieChart width={100} height={100}>
							<Pie data={methodData} cx={50} cy={50} innerRadius={28} outerRadius={44} dataKey="value" paddingAngle={2}>
								{methodData.map((e, i) => <Cell key={i} fill={e.color} />)}
							</Pie>
						</PieChart>
						<div className="space-y-2">
							{methodData.map((m, i) => (
								<div key={i} className="flex items-center justify-between">
									<div className="flex items-center gap-2">
										<div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: m.color }} />
										<span className="text-xs text-slate-600 dark:text-slate-400">{m.name}</span>
									</div>
									<span className="text-xs font-semibold text-slate-900 dark:text-slate-100">{formatCurrency(m.value)}</span>
								</div>
							))}
						</div>
					</div>
				</ChartContainer>
			</motion.div>

			<motion.div variants={itemVariants}>
				<Card padding="none" className="overflow-hidden">
					<Table columns={columns} data={filtered} />
				</Card>
			</motion.div>

			<Modal open={!!selected} onOpenChange={() => setSelected(null)} title="Transaction Details" size="lg">
				{selected && (
					<div className="space-y-5 mt-2">
						<div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
							<div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950/40 flex items-center justify-center">
								<DollarSign className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
							</div>
							<div>
								<p className="text-lg font-semibold text-slate-900 dark:text-slate-100">{formatCurrency(selected.amount)}</p>
								<Badge status={selected.status} className="mt-1">{selected.status}</Badge>
							</div>
						</div>
						<div className="grid grid-cols-2 gap-4">
							{[{ label: 'Invoice', value: selected.invoice }, { label: 'Customer', value: selected.customerName }, { label: 'Branch', value: selected.branch }, { label: 'Method', value: selected.method }, { label: 'Date', value: selected.date }, { label: 'Time', value: selected.time }].map(item => (
								<div key={item.label}>
									<p className="text-xs text-slate-400 mb-0.5">{item.label}</p>
									<p className="text-sm font-medium text-slate-900 dark:text-slate-100">{item.value}</p>
								</div>
							))}
						</div>
					</div>
				)}
			</Modal>
		</motion.div>
	)
}
