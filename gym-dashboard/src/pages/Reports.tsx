import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Download, TrendingUp, Users, DollarSign,
  Activity, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, ComposedChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { cn, formatCurrency } from '@/lib/utils';
import { Card, Button, useToast } from '@/components/ui';
import { reportData } from '@/data/mockData';

const Reports = () => {
  const [period, setPeriod] = useState('12m');
  const { toast } = useToast();

  return (
    <div className="space-y-5">
      {/* KPI Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Total Revenue (YTD)', value: '$1.9M', delta: 12.5, icon: DollarSign, color: 'bg-blue-500' },
          { label: 'Total Members', value: '1,247', delta: 8.3, icon: Users, color: 'bg-emerald-500' },
          { label: 'Avg Attendance', value: '298/day', delta: 5.2, icon: Activity, color: 'bg-violet-500' },
          { label: 'Retention Rate', value: '91%', delta: 2.1, icon: TrendingUp, color: 'bg-amber-500' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div className={cn('p-2.5 rounded-xl', s.color)}>
                  <s.icon className="h-5 w-5 text-white" />
                </div>
                <div className={cn(
                  'flex items-center gap-0.5 text-xs font-medium px-2 py-1 rounded-full',
                  s.delta >= 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                )}>
                  {s.delta >= 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {Math.abs(s.delta)}%
                </div>
              </div>
              <p className="text-xs text-text-muted mt-3">{s.label}</p>
              <p className="text-xl font-bold text-text-primary tab-numeric mt-0.5">{s.value}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Revenue trend */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card padding="none">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-text-primary">Revenue Trend</h3>
                <p className="text-xs text-text-muted">Monthly revenue over the year</p>
              </div>
              <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                {['6m', '12m'].map((p) => (
                  <button
                    key={p}
                    onClick={() => setPeriod(p)}
                    className={cn(
                      'px-2.5 py-1 text-xs font-medium rounded-md transition-all',
                      period === p ? 'bg-white shadow-sm text-text-primary' : 'text-text-muted'
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div className="p-4">
              <ResponsiveContainer width="100%" height={280}>
                <ComposedChart data={reportData.revenueTrend} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                  <Tooltip formatter={(value) => [formatCurrency(value as number), 'Revenue']} />
                  <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Revenue" />
                  <Line type="monotone" dataKey="amount" stroke="#1d4ed8" strokeWidth={2} dot={false} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        {/* Attendance trend */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <Card padding="none">
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-text-primary">Attendance Trend</h3>
              <p className="text-xs text-text-muted">Daily check-ins over the last 30 days</p>
            </div>
            <div className="p-4">
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={reportData.attendanceTrend} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
                  <defs>
                    <linearGradient id="gradReport" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} interval={4} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="count" stroke="#10b981" strokeWidth={2} fill="url(#gradReport)" name="Check-ins" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Branch performance */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card padding="none">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-text-primary">Branch Performance</h3>
              <p className="text-xs text-text-muted">Members and revenue by location</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => toast({ type: 'success', title: 'Export started', message: 'Generating your report export...' })}>
              <Download className="h-3.5 w-3.5" />
              Export
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Branch</th>
                  <th className="text-right text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Members</th>
                  <th className="text-right text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Revenue</th>
                  <th className="text-right text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Occupancy</th>
                  <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3 hidden lg:table-cell">Trend</th>
                </tr>
              </thead>
              <tbody>
                {reportData.branchPerformance.map((branch) => (
                  <tr key={branch.name} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium text-text-primary">{branch.name}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm font-semibold text-text-primary tab-numeric">{branch.members.toLocaleString()}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm font-semibold text-text-primary tab-numeric">{formatCurrency(branch.revenue)}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className={cn(
                        'text-sm font-semibold tab-numeric',
                        branch.members > 400 ? 'text-emerald-600' : branch.members > 250 ? 'text-amber-600' : 'text-text-secondary'
                      )}>
                        {Math.round((branch.members / 700) * 100)}%
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <div className="flex items-center gap-1">
                        <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                        <span className="text-xs text-emerald-600 font-medium">+{(Math.random() * 10 + 2).toFixed(1)}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>

      {/* Trainer performance */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
        <Card padding="none">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-text-primary">Trainer Performance</h3>
            <p className="text-xs text-text-muted">Top trainers by member count and rating</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Trainer</th>
                  <th className="text-right text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Members</th>
                  <th className="text-right text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Classes</th>
                  <th className="text-right text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Rating</th>
                </tr>
              </thead>
              <tbody>
                {reportData.trainerPerformance.map((trainer) => (
                  <tr key={trainer.name} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium text-text-primary">{trainer.name}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm font-semibold text-text-primary tab-numeric">{trainer.members}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm text-text-secondary tab-numeric">{trainer.classes}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <span className="text-sm font-semibold text-text-primary tab-numeric">{trainer.rating}</span>
                        <svg className="h-3 w-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>

      {/* Class occupancy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card padding="none">
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-text-primary">Class Occupancy</h3>
              <p className="text-xs text-text-muted">Enrollment rate by category</p>
            </div>
            <div className="p-4">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={reportData.classOccupancy} layout="vertical" margin={{ top: 0, right: 20, bottom: 0, left: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} tickLine={false} axisLine={false} />
                  <Tooltip formatter={(value) => [`${value}%`, 'Occupancy']} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} name="Occupancy">
                    {reportData.classOccupancy.map((entry, index) => (
                      <rect key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
          <Card padding="none">
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-text-primary">Plan Distribution</h3>
              <p className="text-xs text-text-muted">Members by membership plan</p>
            </div>
            <div className="p-4">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={reportData.planDistribution} layout="vertical" margin={{ top: 0, right: 20, bottom: 0, left: 80 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} name="Members">
                    {reportData.planDistribution.map((entry, index) => (
                      <rect key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export { Reports };
