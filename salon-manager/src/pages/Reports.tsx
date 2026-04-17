import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, BarChart3, TrendingUp, Users, Scissors, XCircle } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from 'recharts'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ChartContainer } from '@/components/ui/ChartContainer'
import { reportData, branches } from '@/data/mockData'
import { formatCurrency, cn } from '@/lib/utils'

const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const itemVariants = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } } }

const CustomTooltip = ({ active, payload, label }: any) => {
	if (!active || !payload?.length) return null
	return (
		<div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 shadow-lg text-xs">
			<p className="font-medium text-slate-900 dark:text-slate-100 mb-1">{label}</p>
			{payload.map((p: any, i: number) => (
				<p key={i} className="text-slate-500"><span style={{ color: p.color }}>{p.name}: </span><span className="font-medium">{p.value?.toLocaleString()}</span></p>
			))}
		</div>
	)
}

export function ReportsPage() {
	const [activeTab, setActiveTab] = useState('overview')

	const tabs = [
		{ id: 'overview', label: 'Overview' },
		{ id: 'bookings', label: 'Bookings' },
		{ id: 'revenue', label: 'Revenue' },
		{ id: 'staff', label: 'Staff' },
		{ id: 'services', label: 'Services' },
	]

	return (
		<motion.div variants={containerVariants} initial="hidden" animate="show" className="p-6 space-y-6">
			<motion.div variants={itemVariants} className="flex flex-wrap items-center justify-between gap-4">
				<div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
					{tabs.map(tab => (
						<button key={tab.id} onClick={() => setActiveTab(tab.id)}
							className={cn('px-4 py-2 text-sm font-medium rounded-md transition-all', activeTab === tab.id ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
							{tab.label}
						</button>
					))}
				</div>
				<Button variant="outline"><Download className="w-4 h-4" /> Export Report</Button>
			</motion.div>

			{/* KPI Summary */}
			<motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
				{[
					{ label: 'Total Bookings', value: '3,090', change: '+12%', positive: true, icon: <BarChart3 className="w-4.5 h-4.5" />, color: '#3b82f6' },
					{ label: 'Total Revenue', value: '$381K', change: '+8%', positive: true, icon: <TrendingUp className="w-4.5 h-4.5" />, color: '#10b981' },
					{ label: 'Active Customers', value: '2,140', change: '+5%', positive: true, icon: <Users className="w-4.5 h-4.5" />, color: '#8b5cf6' },
					{ label: 'Cancellation Rate', value: '4.2%', change: '-1.1%', positive: true, icon: <XCircle className="w-4.5 h-4.5" />, color: '#ef4444' },
				].map((s, i) => (
					<Card key={i} className="p-4">
						<div className="flex items-center justify-between mb-2">
							<p className="text-xs font-medium text-slate-500">{s.label}</p>
							<div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${s.color}15`, color: s.color }}>{s.icon}</div>
						</div>
						<p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{s.value}</p>
						<p className={cn('text-xs font-medium mt-1', s.positive ? 'text-emerald-600' : 'text-red-600')}>{s.change} vs last month</p>
					</Card>
				))}
			</motion.div>

			{/* Main charts */}
			<motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				<ChartContainer title="Bookings Trend" subtitle="Monthly bookings over the past 6 months">
					<ResponsiveContainer width="100%" height={260}>
						<AreaChart data={reportData.bookingsTrend}>
							<defs>
								<linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
									<stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
									<stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
								</linearGradient>
							</defs>
							<CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" />
							<XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
							<YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
							<Tooltip content={<CustomTooltip />} />
							<Area type="monotone" dataKey="bookings" stroke="#3b82f6" strokeWidth={2} fill="url(#colorBookings)" name="Bookings" />
						</AreaChart>
					</ResponsiveContainer>
				</ChartContainer>

				<ChartContainer title="Revenue vs Bookings" subtitle="Correlation analysis">
					<ResponsiveContainer width="100%" height={260}>
						<LineChart data={reportData.bookingsTrend}>
							<CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" />
							<XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
							<YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
							<Tooltip content={<CustomTooltip />} />
							<Legend />
							<Line type="monotone" dataKey="bookings" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} name="Bookings" />
							<Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} name="Revenue ($)" />
						</LineChart>
					</ResponsiveContainer>
				</ChartContainer>
			</motion.div>

			<motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				<ChartContainer title="Service Popularity" subtitle="Bookings by service category">
					<ResponsiveContainer width="100%" height={260}>
						<PieChart>
							<Pie data={reportData.serviceMix} cx="50%" cy="50%" outerRadius={90} innerRadius={50} dataKey="value" label={({ name, value }) => `${name}: ${value}%`} labelLine={false}>
								{reportData.serviceMix.map((entry, i) => <Cell key={i} fill={entry.color} />)}
							</Pie>
							<Tooltip content={<CustomTooltip />} />
						</PieChart>
					</ResponsiveContainer>
				</ChartContainer>

				<ChartContainer title="Staff Performance" subtitle="Revenue by team member">
					<ResponsiveContainer width="100%" height={260}>
						<BarChart data={reportData.staffPerformance} layout="vertical" barCategoryGap="20%">
							<CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" horizontal={false} />
							<XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
							<YAxis dataKey="name" type="category" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={100} />
							<Tooltip content={<CustomTooltip />} />
							<Bar dataKey="revenue" fill="#8b5cf6" radius={[0, 4, 4, 0]} name="Revenue" opacity={0.8} />
						</BarChart>
					</ResponsiveContainer>
				</ChartContainer>
			</motion.div>

			{/* Branch Performance */}
			<motion.div variants={itemVariants}>
				<ChartContainer title="Branch Performance" subtitle="Revenue and utilization by location">
					<ResponsiveContainer width="100%" height={300}>
						<BarChart data={reportData.branchPerformance} barCategoryGap="30%">
							<CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
							<XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
							<YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
							<Tooltip content={<CustomTooltip />} />
							<Legend />
							<Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Revenue ($)" opacity={0.8} />
							<Bar dataKey="utilization" fill="#10b981" radius={[4, 4, 0, 0]} name="Utilization (%)" opacity={0.8} />
						</BarChart>
					</ResponsiveContainer>
				</ChartContainer>
			</motion.div>

			{/* Insights Cards */}
			<motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
				{[
					{ icon: <TrendingUp className="w-4 h-4" />, color: '#10b981', title: 'Repeat Customer Rate', value: '68%', desc: 'Up from 62% last quarter. Strong loyalty program performance.' },
					{ icon: <XCircle className="w-4 h-4" />, color: '#ef4444', title: 'Cancellation Ratio', value: '4.2%', desc: 'Below industry average of 8%. Keep this momentum.' },
					{ icon: <Users className="w-4 h-4" />, color: '#3b82f6', title: 'No-Show Rate', value: '2.1%', desc: 'Very low no-show rate. SMS reminders are working well.' },
				].map((item, i) => (
					<Card key={i} className="p-5">
						<div className="flex items-center gap-3 mb-3">
							<div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${item.color}15`, color: item.color }}>{item.icon}</div>
							<div>
								<p className="text-xs text-slate-400">{item.title}</p>
								<p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{item.value}</p>
							</div>
						</div>
						<p className="text-xs text-slate-500">{item.desc}</p>
					</Card>
				))}
			</motion.div>
		</motion.div>
	)
}
