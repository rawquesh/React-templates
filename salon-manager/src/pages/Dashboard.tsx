import { motion } from 'framer-motion'
import {
	CalendarDays, Users, DollarSign, UserCog, Clock, Star,
	TrendingUp, TrendingDown, CalendarPlus, AlertCircle, CheckCircle,
	ArrowRight, ChevronRight, ArrowUpRight, Calendar
} from 'lucide-react'
import {
	AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
	XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { format } from 'date-fns'
import { StatCard } from '@/components/ui/StatCard'
import { ChartContainer } from '@/components/ui/ChartContainer'
import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Table } from '@/components/ui/Table'
import { Button } from '@/components/ui/Button'
import {
	appointments, kpiSummary, reportData, activityFeed, branches, staff
} from '@/data/mockData'
import { formatCurrency } from '@/lib/utils'

const now = new Date()
const todayAppointments = appointments.filter(a => a.date === format(now, 'yyyy-MM-dd'))

const containerVariants = {
	hidden: { opacity: 0 },
	show: {
		opacity: 1,
		transition: { staggerChildren: 0.06 }
	}
}

const itemVariants = {
	hidden: { opacity: 0, y: 12 },
	show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }
}

const CustomTooltip = ({ active, payload, label }: any) => {
	if (!active || !payload?.length) return null
	return (
		<div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 shadow-lg text-xs">
			<p className="font-medium text-slate-900 dark:text-slate-100 mb-1">{label}</p>
			{payload.map((p: any, i: number) => (
				<p key={i} className="text-slate-500">
					<span style={{ color: p.color }}>{p.name}: </span>
					<span className="font-medium">{p.value}</span>
				</p>
			))}
		</div>
	)
}

export function DashboardPage() {
	return (
		<motion.div
			variants={containerVariants}
			initial="hidden"
			animate="show"
			className="p-6 space-y-6"
		>
			{/* KPI Cards */}
			<motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
				<StatCard
					title="Today's Appointments"
					value={kpiSummary.todayAppointments}
					subtitle="Scheduled for today"
					icon={<CalendarDays className="w-4.5 h-4.5" />}
					color="#3b82f6"
					trend={{ value: 12, positive: true }}
				/>
				<StatCard
					title="Revenue Today"
					value={formatCurrency(kpiSummary.todayRevenue)}
					subtitle="From paid appointments"
					icon={<DollarSign className="w-4.5 h-4.5" />}
					color="#10b981"
					trend={{ value: 8, positive: true }}
				/>
				<StatCard
					title="Total Clients"
					value={kpiSummary.totalCustomers}
					subtitle="Active customers"
					icon={<Users className="w-4.5 h-4.5" />}
					color="#8b5cf6"
					trend={{ value: 5, positive: true }}
				/>
				<StatCard
					title="Staff On Duty"
					value={`${kpiSummary.activeStaff}/${staff.length}`}
					subtitle="Available today"
					icon={<UserCog className="w-4.5 h-4.5" />}
					color="#f59e0b"
				/>
			</motion.div>

			{/* Secondary KPIs */}
			<motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
				<StatCard
					title="Pending Confirm"
					value={kpiSummary.pendingConfirmations}
					subtitle="Awaiting confirmation"
					icon={<Clock className="w-4.5 h-4.5" />}
					color="#f97316"
				/>
				<StatCard
					title="Occupancy Rate"
					value={`${kpiSummary.occupancyRate}%`}
					subtitle="Today's utilization"
					icon={<TrendingUp className="w-4.5 h-4.5" />}
					color="#06b6d4"
					trend={{ value: 3, positive: true }}
				/>
				<StatCard
					title="Avg Rating"
					value={`${kpiSummary.avgRating}`}
					subtitle="Out of 5.0"
					icon={<Star className="w-4.5 h-4.5" />}
					color="#ec4899"
					trend={{ value: 0.1, positive: true }}
				/>
				<StatCard
					title="Cancellations"
					value={kpiSummary.cancellations}
					subtitle="This week"
					icon={<AlertCircle className="w-4.5 h-4.5" />}
					color="#ef4444"
					trend={{ value: -2, positive: true }}
				/>
			</motion.div>

			{/* Charts Row */}
			<motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Revenue Trend */}
				<ChartContainer
					title="Revenue Trend"
					subtitle="Last 6 months"
					className="lg:col-span-2"
					action={
						<div className="flex gap-1">
							{['Week', 'Month', 'Year'].map((label, i) => (
								<button
									key={label}
									className={`px-2.5 py-1 text-[10px] font-medium rounded-md transition-colors ${
										i === 1
											? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
											: 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
									}`}
								>
									{label}
								</button>
							))}
						</div>
					}
				>
					<ResponsiveContainer width="100%" height={260}>
						<AreaChart data={reportData.bookingsTrend}>
							<defs>
								<linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
									<stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
									<stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
								</linearGradient>
							</defs>
							<CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" />
							<XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
							<YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
							<Tooltip content={<CustomTooltip />} />
							<Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} fill="url(#colorRevenue)" name="Revenue" />
						</AreaChart>
					</ResponsiveContainer>
				</ChartContainer>

				{/* Service Mix */}
				<ChartContainer title="Service Mix" subtitle="Distribution by category">
					<div className="flex items-center gap-4">
						<PieChart width={120} height={120}>
							<Pie data={reportData.serviceMix} cx={60} cy={60} innerRadius={36} outerRadius={54} dataKey="value" paddingAngle={2}>
								{reportData.serviceMix.map((entry, i) => (
									<Cell key={i} fill={entry.color} />
								))}
							</Pie>
						</PieChart>
						<div className="flex-1 space-y-2">
							{reportData.serviceMix.map((item, i) => (
								<div key={i} className="flex items-center justify-between">
									<div className="flex items-center gap-2">
										<div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
										<span className="text-xs text-slate-600 dark:text-slate-400">{item.name}</span>
									</div>
									<span className="text-xs font-semibold text-slate-900 dark:text-slate-100">{item.value}%</span>
								</div>
							))}
						</div>
					</div>
				</ChartContainer>
			</motion.div>

			{/* Middle Row: Upcoming + Activity */}
			<motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Upcoming Appointments */}
				<div className="lg:col-span-2 rounded-xl border bg-white/90 dark:bg-slate-900/90 border-slate-200/80 dark:border-slate-700/80 shadow-sm overflow-hidden">
					<div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800/60">
						<div>
							<h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Upcoming Appointments</h3>
							<p className="text-xs text-slate-400 mt-0.5">Next 4 scheduled</p>
						</div>
						<Button variant="ghost" size="sm" className="text-xs">View All <ChevronRight className="w-3 h-3" /></Button>
					</div>
					<div className="divide-y divide-slate-100 dark:divide-slate-800/60">
						{todayAppointments.slice(0, 5).map((appt, i) => (
							<motion.div
								key={appt.id}
								initial={{ opacity: 0, x: -8 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ delay: i * 0.05 }}
								className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
							>
								<Avatar name={appt.customerName} avatar={appt.customerAvatar} color={appt.customerAvatarColor} size="sm" />
								<div className="flex-1 min-w-0">
									<div className="flex items-center gap-2">
										<p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">{appt.customerName}</p>
										<Badge status={appt.status}>{appt.status}</Badge>
									</div>
									<div className="flex items-center gap-3 mt-0.5">
										<span className="text-xs text-slate-400">{appt.serviceName}</span>
										<span className="text-slate-200 dark:text-slate-700">·</span>
										<span className="text-xs text-slate-400">{appt.staffName}</span>
									</div>
								</div>
								<div className="text-right flex-shrink-0">
									<p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{appt.startTime}</p>
									<p className="text-xs text-slate-400">{formatCurrency(appt.price)}</p>
								</div>
							</motion.div>
						))}
					</div>
				</div>

				{/* Activity Feed */}
				<div className="rounded-xl border bg-white/90 dark:bg-slate-900/90 border-slate-200/80 dark:border-slate-700/80 shadow-sm overflow-hidden">
					<div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800/60">
						<div>
							<h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Activity</h3>
							<p className="text-xs text-slate-400 mt-0.5">Recent events</p>
						</div>
						<div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
					</div>
					<div className="p-3 space-y-1">
						{activityFeed.slice(0, 8).map((item, i) => (
							<motion.div
								key={item.id}
								initial={{ opacity: 0, x: 8 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ delay: i * 0.04 }}
								className="flex items-start gap-3 px-2 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
							>
								<div
									className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
									style={{ backgroundColor: `${item.color}15` }}
								>
									<ArrowRight className="w-3.5 h-3.5" style={{ color: item.color }} />
								</div>
								<div className="flex-1 min-w-0">
									<p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{item.message}</p>
									<p className="text-[10px] text-slate-400 mt-0.5">{item.time}</p>
								</div>
							</motion.div>
						))}
					</div>
				</div>
			</motion.div>

			{/* Bottom Row: Daily Bookings + Branch Performance */}
			<motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				<ChartContainer
					title="Daily Bookings"
					subtitle="Last 14 days"
				>
					<ResponsiveContainer width="100%" height={220}>
						<BarChart data={reportData.dailyBookings} barCategoryGap="30%">
							<CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
							<XAxis dataKey="date" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
							<YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
							<Tooltip content={<CustomTooltip />} />
							<Bar dataKey="bookings" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Bookings" opacity={0.8} />
						</BarChart>
					</ResponsiveContainer>
				</ChartContainer>

				<ChartContainer
					title="Branch Performance"
					subtitle="Revenue by location"
				>
					<ResponsiveContainer width="100%" height={220}>
						<BarChart data={reportData.branchPerformance} layout="vertical" barCategoryGap="25%">
							<CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" horizontal={false} />
							<XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
							<YAxis dataKey="name" type="category" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={120} />
							<Tooltip content={<CustomTooltip />} />
							<Bar dataKey="revenue" radius={[0, 4, 4, 0]} name="Revenue">
								{reportData.branchPerformance.map((entry, i) => (
									<Cell key={i} fill={branches[i]?.color || '#3b82f6'} />
								))}
							</Bar>
						</BarChart>
					</ResponsiveContainer>
				</ChartContainer>
			</motion.div>

			{/* Quick Reminders */}
			<motion.div variants={itemVariants}>
				<div className="rounded-xl border bg-white/90 dark:bg-slate-900/90 border-slate-200/80 dark:border-slate-700/80 shadow-sm p-5">
					<h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">Reminders & Alerts</h3>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-3">
						{[
							{ icon: <AlertCircle className="w-4 h-4" />, color: '#f97316', title: '4 Pending Confirmations', desc: 'Follow up with clients for upcoming appointments' },
							{ icon: <Calendar className="w-4 h-4" />, color: '#3b82f6', title: 'Holiday Schedule', desc: 'July 4th reduced hours — review branch schedules' },
							{ icon: <Star className="w-4 h-4" />, color: '#ec4899', title: 'New Review', desc: '5-star review from Evelyn Miller needs response' },
						].map((item, i) => (
							<motion.div
								key={i}
								whileHover={{ scale: 1.01 }}
								className="flex items-start gap-3 p-3 rounded-lg border border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 transition-colors cursor-pointer"
							>
								<div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${item.color}12`, color: item.color }}>
									{item.icon}
								</div>
								<div>
									<p className="text-sm font-medium text-slate-900 dark:text-slate-100">{item.title}</p>
									<p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
								</div>
							</motion.div>
						))}
					</div>
				</div>
			</motion.div>
		</motion.div>
	)
}
