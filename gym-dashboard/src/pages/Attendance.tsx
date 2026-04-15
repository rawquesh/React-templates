import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Clock, AlertTriangle, CheckCircle2, XCircle, Download
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer
} from 'recharts';
import { cn, formatNumber } from '@/lib/utils';
import { Card, Badge, Avatar, Button, Select, useToast } from '@/components/ui';
import { attendance, branches, members, getBranchById } from '@/data/mockData';

const Attendance = () => {
  const [dateFilter, setDateFilter] = useState('2026-04-15');
  const [branchFilter, setBranchFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const { toast } = useToast();

  const todayAttendance = attendance.filter(a => a.date === dateFilter);
  const present = todayAttendance.filter(a => a.status === 'present').length;
  const late = todayAttendance.filter(a => a.status === 'late').length;
  const absent = members.filter(m => m.status === 'active').length - todayAttendance.length;

  const filteredAttendance = useMemo(() => {
    return todayAttendance.filter((a) => {
      const matchBranch = branchFilter === 'all' || a.branchId === branchFilter;
      const matchStatus = statusFilter === 'all' || a.status === statusFilter;
      return matchBranch && matchStatus;
    });
  }, [todayAttendance, branchFilter, statusFilter]);

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Today's Check-ins", value: formatNumber(todayAttendance.length), icon: Clock, color: 'bg-blue-500', bg: 'bg-blue-50' },
          { label: 'Present', value: present, icon: CheckCircle2, color: 'bg-emerald-500', bg: 'bg-emerald-50', textColor: 'text-emerald-600' },
          { label: 'Late', value: late, icon: AlertTriangle, color: 'bg-amber-500', bg: 'bg-amber-50', textColor: 'text-amber-600' },
          { label: 'Absent', value: absent, icon: XCircle, color: 'bg-rose-500', bg: 'bg-rose-50', textColor: 'text-rose-600' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className={cn('p-2.5 rounded-xl', stat.bg)}>
                  <stat.icon className={cn('h-5 w-5', stat.color.replace('bg-', 'text-'))} />
                </div>
                <div>
                  <p className="text-xs text-text-muted">{stat.label}</p>
                  <p className={cn('text-2xl font-bold tab-numeric', stat.textColor || 'text-text-primary')}>
                    {stat.value}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Attendance trend */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card padding="none">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-text-primary">Attendance Trend</h3>
                <p className="text-xs text-text-muted">Last 14 days</p>
              </div>
            </div>
            <div className="p-4">
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={(() => {
                  const last14 = Array.from({ length: 14 }, (_, i) => {
                    const d = new Date('2026-04-15');
                    d.setDate(d.getDate() - 13 + i);
                    const dateStr = d.toISOString().split('T')[0];
                    return {
                      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                      count: attendance.filter(a => a.date === dateStr).length,
                    };
                  });
                  return last14;
                })()} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                  <defs>
                    <linearGradient id="gradAtt" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} fill="url(#gradAtt)" name="Check-ins" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        {/* Branch breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Card padding="none">
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-text-primary">Branch Breakdown</h3>
              <p className="text-xs text-text-muted">Today's attendance</p>
            </div>
            <div className="p-4 space-y-3">
              {branches.filter(b => b.status === 'open').map((branch) => {
                const count = todayAttendance.filter(a => a.branchId === branch.id).length;
                const pct = Math.min(100, Math.round((count / todayAttendance.length) * 100)) || 0;
                return (
                  <div key={branch.id}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-text-primary">{branch.name.replace('FitCore ', '')}</span>
                      <span className="text-xs text-text-muted tab-numeric">{count}</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-blue-500 transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Heatmap */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card padding="none">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-text-primary">Weekly Heatmap</h3>
            <p className="text-xs text-text-muted">Average attendance by day and hour</p>
          </div>
          <div className="p-4 overflow-x-auto">
            <div className="flex gap-1 min-w-[600px]">
              <div className="flex flex-col gap-1 pr-2">
                <div className="h-8" />
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="h-7 flex items-center">
                    <span className="text-xs text-text-muted w-8">{day}</span>
                  </div>
                ))}
              </div>
              {Array.from({ length: 12 }, (_, h) => {
                const hour = h + 6;
                return (
                  <div key={hour} className="flex flex-col gap-1">
                    <div className="h-8 flex items-center justify-center">
                      <span className="text-xs text-text-muted">{hour > 12 ? `${hour - 12}PM` : hour === 12 ? '12PM' : `${hour}AM`}</span>
                    </div>
                    {[0, 1, 2, 3, 4, 5, 6].map(day => {
                      const count = attendance.filter(a => {
                        const d = new Date(a.date);
                        return d.getDay() === day && parseInt(a.checkInTime.split(':')[0]) === hour;
                      }).length;
                      const intensity = Math.min(1, count / 50);
                      return (
                        <div
                          key={day}
                          className="h-7 w-12 rounded-md transition-all hover:scale-105"
                          style={{
                            backgroundColor: `rgba(59, 130, 246, ${0.05 + intensity * 0.7})`,
                          }}
                          title={`${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][day]} ${hour}:00 - ${count} check-ins`}
                        />
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Attendance list */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
      >
        <Card padding="none">
          <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-text-primary">Check-in Log</h3>
              <p className="text-xs text-text-muted">{filteredAttendance.length} records</p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="h-9 rounded-lg border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40"
              />
              <Select
                value={branchFilter}
                onValueChange={setBranchFilter}
                options={[
                  { label: 'All Branches', value: 'all' },
                  ...branches.map(b => ({ label: b.name.replace('FitCore ', ''), value: b.id })),
                ]}
                className="w-36"
              />
              <Select
                value={statusFilter}
                onValueChange={setStatusFilter}
                options={[
                  { label: 'All Status', value: 'all' },
                  { label: 'Present', value: 'present' },
                  { label: 'Late', value: 'late' },
                ]}
                className="w-32"
              />
              <Button variant="outline" size="sm" onClick={() => toast({ type: 'success', title: 'Export started', message: `Exporting ${filteredAttendance.length} attendance records...` })}>
                <Download className="h-3.5 w-3.5" />
                Export
              </Button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Member</th>
                  <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Branch</th>
                  <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3 hidden md:table-cell">Date</th>
                  <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Check-in</th>
                  <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3 hidden lg:table-cell">Check-out</th>
                  <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredAttendance.slice(0, 20).map((record, i) => (
                  <motion.tr
                    key={record.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.02 }}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Avatar name={record.memberName} size="sm" />
                        <span className="text-sm font-medium text-text-primary">{record.memberName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-text-secondary">
                        {getBranchById(record.branchId)?.name.replace('FitCore ', '')}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className="text-sm text-text-secondary tab-numeric">
                        {new Date(record.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium text-text-primary tab-numeric">{record.checkInTime}</span>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <span className="text-sm text-text-secondary tab-numeric">{record.checkOutTime || '—'}</span>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={record.status === 'present' ? 'success' : 'warning'} size="sm">
                        {record.status}
                      </Badge>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export { Attendance };
