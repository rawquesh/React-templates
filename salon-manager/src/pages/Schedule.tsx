import { useState } from 'react'
import { motion } from 'framer-motion'
import { format, addDays } from 'date-fns'
import { ChevronLeft, ChevronRight, Clock, Users, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { scheduleSlots, staff } from '@/data/mockData'
import { cn } from '@/lib/utils'

const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.04 } } }
const itemVariants = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } } }

const now = new Date()
const weekDays = Array.from({ length: 7 }, (_, i) => addDays(now, i - 3))

const statusColors: Record<string, string> = {
	completed: 'bg-emerald-500',
	confirmed: 'bg-blue-500',
	pending: 'bg-amber-400',
	'checked-in': 'bg-cyan-500',
	cancelled: 'bg-red-400',
	'no-show': 'bg-orange-400',
}

export function SchedulePage() {
	const [weekOffset, setWeekOffset] = useState(0)

	return (
		<motion.div variants={containerVariants} initial="hidden" animate="show" className="p-6 space-y-6">
			{/* Header */}
			<motion.div variants={itemVariants} className="flex items-center justify-between">
				<div>
					<h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
						{format(addDays(now, -3), 'MMMM yyyy')}
					</h2>
					<p className="text-xs text-slate-400">Weekly schedule overview</p>
				</div>
				<div className="flex items-center gap-2">
					<Button variant="ghost" size="sm" onClick={() => setWeekOffset(w => w - 1)}><ChevronLeft className="w-4 h-4" /></Button>
					<Button variant="outline" size="sm" onClick={() => setWeekOffset(0)}>Today</Button>
					<Button variant="ghost" size="sm" onClick={() => setWeekOffset(w => w + 1)}><ChevronRight className="w-4 h-4" /></Button>
				</div>
			</motion.div>

			{/* Legend */}
			<motion.div variants={itemVariants} className="flex flex-wrap gap-3">
				{Object.entries(statusColors).map(([status, color]) => (
					<div key={status} className="flex items-center gap-1.5">
						<div className={cn('w-2.5 h-2.5 rounded-full', color)} />
						<span className="text-xs text-slate-500 capitalize">{status}</span>
					</div>
				))}
			</motion.div>

			{/* Schedule Board */}
			<motion.div variants={itemVariants} className="rounded-xl border bg-white/90 dark:bg-slate-900/90 border-slate-200/80 dark:border-slate-700/80 overflow-hidden">
				{/* Day headers */}
				<div className="grid grid-cols-8 border-b border-slate-200/80 dark:border-slate-700/80">
					<div className="p-3 text-xs font-medium text-slate-400 border-r border-slate-200/80 dark:border-slate-700/80">Time</div>
					{weekDays.map((day, i) => {
						const isToday = format(day, 'yyyy-MM-dd') === format(now, 'yyyy-MM-dd')
						return (
							<div key={i} className={cn('p-3 text-center border-r last:border-r-0 border-slate-200/80 dark:border-slate-700/80', isToday ? 'bg-blue-50 dark:bg-blue-950/20' : '')}>
								<p className="text-xs font-medium text-slate-500">{format(day, 'EEE')}</p>
								<p className={cn('text-lg font-bold', isToday ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-slate-100')}>{format(day, 'd')}</p>
							</div>
						)
					})}
				</div>

				{/* Time slots */}
				<div className="divide-y divide-slate-100 dark:divide-slate-800/60">
					{scheduleSlots.map((slot, si) => (
						<div key={si} className="grid grid-cols-8 min-h-[56px]">
							<div className="p-2 text-xs font-mono text-slate-400 flex items-center border-r border-slate-200/80 dark:border-slate-700/80">
								{slot.hour}
							</div>
							{weekDays.map((day, di) => {
								const slotAppts = slot.appointments.filter(a => a.date === format(day, 'yyyy-MM-dd'))
								return (
									<div key={di} className={cn(
										'p-1 border-r last:border-r-0 border-slate-200/80 dark:border-slate-700/80',
										'flex flex-col gap-1'
									)}>
										{slotAppts.slice(0, 2).map(appt => (
											<div key={appt.id} className={cn('rounded px-1.5 py-0.5 text-[10px] font-medium text-white truncate', statusColors[appt.status])}>
												{appt.startTime} {appt.customerName.split(' ')[0]}
											</div>
										))}
										{slotAppts.length > 2 && (
											<span className="text-[10px] text-slate-400">+{slotAppts.length - 2} more</span>
										)}
									</div>
								)
							})}
						</div>
					))}
				</div>
			</motion.div>

			{/* Today's Timeline */}
			<motion.div variants={itemVariants} className="rounded-xl border bg-white/90 dark:bg-slate-900/90 border-slate-200/80 dark:border-slate-700/80 overflow-hidden">
				<div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800/60">
					<h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Today's Timeline</h3>
					<p className="text-xs text-slate-400 mt-0.5">{format(now, 'EEEE, MMMM d, yyyy')}</p>
				</div>
				<div className="p-4 space-y-3">
					{scheduleSlots.filter(s => s.appointments.length > 0).slice(0, 6).map((slot, i) => (
						<div key={i} className="flex items-start gap-4">
							<div className="w-14 text-right flex-shrink-0">
								<p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{slot.hour}</p>
							</div>
							<div className="relative flex-1">
								<div className="absolute left-0 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-700 -translate-x-1/2" />
								<div className="space-y-2">
									{slot.appointments.slice(0, 2).map((appt, j) => (
										<motion.div key={appt.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: (i * 2 + j) * 0.05 }}
											className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 transition-colors">
											<Avatar name={appt.customerName} avatar={appt.customerAvatar} color={appt.customerAvatarColor} size="sm" />
											<div className="flex-1 min-w-0">
												<p className="text-sm font-medium text-slate-900 dark:text-slate-100">{appt.customerName}</p>
												<p className="text-xs text-slate-400">{appt.serviceName} · {appt.staffName}</p>
											</div>
											<div className="text-right flex-shrink-0">
												<p className="text-xs font-medium text-slate-700 dark:text-slate-300">{appt.startTime}</p>
												<Badge status={appt.status} className="mt-1">{appt.status}</Badge>
											</div>
										</motion.div>
									))}
								</div>
							</div>
						</div>
					))}
				</div>
			</motion.div>
		</motion.div>
	)
}
