import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import {
  Users, CreditCard, Clock, DollarSign, TrendingUp, TrendingDown,
  AlertTriangle, UserCheck, Activity, LogIn,
  UserPlus, Calendar, RefreshCw, TrendingUp as TrendIcon, Megaphone, UserCog,
  Dumbbell, LogOut
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { cn, formatCurrency, formatNumber } from '@/lib/utils';
import { Card, Badge, Avatar, Button, useToast } from '@/components/ui';
import {
  dashboardStats, reportData, activityFeed, getRecentCheckins,
  getExpiringMembers, branches
} from '@/data/mockData';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay, ease: 'easeOut' as const },
});

const StatCard = ({ icon: Icon, label, value, delta, deltaLabel, color, delay }: any) => (
  <motion.div {...fadeUp(delay)}>
    <Card hover className="p-5 group">
      <div className="flex items-start justify-between">
        <div className={cn('p-2.5 rounded-xl', color)}>
          <Icon className="h-5 w-5 text-white" />
        </div>
        <div className={cn(
          'flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full',
          delta >= 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
        )}>
          {delta >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {Math.abs(delta)}%
        </div>
      </div>
      <div className="mt-4">
        <p className="text-xs font-medium text-text-muted uppercase tracking-wide">{label}</p>
        <p className="text-2xl font-bold text-text-primary tab-numeric mt-0.5">{value}</p>
        <p className="text-xs text-text-muted mt-1">{deltaLabel}</p>
      </div>
    </Card>
  </motion.div>
);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-dropdown px-3 py-2">
      <p className="text-xs font-medium text-text-primary">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} className="text-xs text-text-secondary">
          <span className="font-medium" style={{ color: p.color }}>{p.name}:</span> {p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
};

const Dashboard = () => {
  const [period, setPeriod] = useState<'7d' | '30d' | '90d'>('30d');
  const navigate = useNavigate();
  const { toast } = useToast();

  const stats = [
    { icon: Users, label: 'Total Members', value: formatNumber(dashboardStats.totalMembers), delta: dashboardStats.memberGrowth, deltaLabel: 'vs last month', color: 'bg-blue-500' },
    { icon: UserCheck, label: 'Active Memberships', value: formatNumber(dashboardStats.activeMemberships), delta: 6.2, deltaLabel: 'currently active', color: 'bg-emerald-500' },
    { icon: Clock, label: "Today's Attendance", value: formatNumber(dashboardStats.todayAttendance), delta: dashboardStats.attendanceGrowth, deltaLabel: 'checked in today', color: 'bg-violet-500' },
    { icon: DollarSign, label: 'Monthly Revenue', value: formatCurrency(dashboardStats.monthlyRevenue), delta: dashboardStats.revenueGrowth, deltaLabel: 'vs last month', color: 'bg-amber-500' },
    { icon: AlertTriangle, label: 'Expiring Soon', value: dashboardStats.expiringSoon, delta: -12, deltaLabel: 'in next 30 days', color: 'bg-rose-500' },
    { icon: UserCog, label: 'Trainer Utilization', value: `${dashboardStats.trainerUtilization}%`, delta: 3.8, deltaLabel: 'avg session fill', color: 'bg-cyan-500' },
  ];

  const recentCheckins = getRecentCheckins(8);
  const expiringMembers = getExpiringMembers(30).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <motion.div {...fadeUp(0)}>
        <Card className="p-5 border-primary-100/50"
          style={{
            background: 'linear-gradient(135deg, var(--banner-gradient-from) 0%, var(--banner-gradient-via) 50%, var(--banner-gradient-to) 100%)',
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-text-primary">Good morning, Alex</h2>
              <p className="text-sm text-text-secondary mt-0.5">
                Here's what's happening at FitCore today. <span className="font-medium" style={{ color: '#3b82f6' }}>312 members</span> have checked in so far.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={() => navigate('/attendance')}>
                <Dumbbell className="h-3.5 w-3.5" />
                Quick Check-in
              </Button>
              <Button variant="primary" size="sm" onClick={() => navigate('/members')}>
                <UserPlus className="h-3.5 w-3.5" />
                Add Member
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 lg:gap-4">
        {stats.map((stat, i) => (
          <StatCard key={stat.label} {...stat} delay={i * 0.05} />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        {/* Attendance trend */}
        <motion.div {...fadeUp(0.3)} className="lg:col-span-2">
          <Card padding="none">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-text-primary">Attendance Trend</h3>
                <p className="text-xs text-text-muted mt-0.5">Check-ins over the last 30 days</p>
              </div>
              <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                {(['7d', '30d', '90d'] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPeriod(p)}
                    className={cn(
                      'px-2.5 py-1 text-xs font-medium rounded-md transition-all',
                      period === p ? 'bg-white shadow-sm text-text-primary' : 'text-text-muted hover:text-text-primary'
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div className="p-4">
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={reportData.attendanceTrend} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                  <defs>
                    <linearGradient id="gradAttendance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} fill="url(#gradAttendance)" name="Check-ins" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        {/* Revenue overview */}
        <motion.div {...fadeUp(0.35)}>
          <Card padding="none">
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-text-primary">Revenue</h3>
              <p className="text-xs text-text-muted mt-0.5">Year to date</p>
            </div>
            <div className="p-4">
              <p className="text-2xl font-bold text-text-primary tab-numeric">$1.9M</p>
              <div className="flex items-center gap-1 mt-1 mb-4">
                <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                <span className="text-xs font-medium text-emerald-600">+12.5%</span>
                <span className="text-xs text-text-muted">vs last year</span>
              </div>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={reportData.revenueTrend.slice(-6)} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Revenue" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Second charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        {/* Membership growth */}
        <motion.div {...fadeUp(0.4)}>
          <Card padding="none">
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-text-primary">Membership Growth</h3>
              <p className="text-xs text-text-muted mt-0.5">Member acquisition trend</p>
            </div>
            <div className="p-4">
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={reportData.membershipGrowth} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="count" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 4, fill: '#8b5cf6', strokeWidth: 0 }} activeDot={{ r: 6 }} name="Members" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        {/* Plan distribution */}
        <motion.div {...fadeUp(0.45)}>
          <Card padding="none">
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-text-primary">Plan Distribution</h3>
              <p className="text-xs text-text-muted mt-0.5">Active members by plan</p>
            </div>
            <div className="p-4 flex items-center gap-4">
              <ResponsiveContainer width={140} height={140}>
                <PieChart>
                  <Pie
                    data={reportData.planDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={60}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {reportData.planDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [value, '']} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2">
                {reportData.planDistribution.slice(0, 4).map((plan) => (
                  <div key={plan.name} className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: plan.fill }} />
                    <span className="text-xs text-text-secondary flex-1 truncate">{plan.name}</span>
                    <span className="text-xs font-medium text-text-primary tab-numeric">{plan.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Peak hours */}
        <motion.div {...fadeUp(0.5)}>
          <Card padding="none">
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-text-primary">Peak Hours</h3>
              <p className="text-xs text-text-muted mt-0.5">Average check-ins by hour</p>
            </div>
            <div className="p-4">
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={reportData.peakHours} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="hour" tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} interval={2} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" fill="#06b6d4" radius={[3, 3, 0, 0]} name="Check-ins" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        {/* Recent check-ins */}
        <motion.div {...fadeUp(0.5)}>
          <Card padding="none">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-text-primary">Recent Check-ins</h3>
              <button className="text-xs text-primary-600 hover:text-primary-700 font-medium" onClick={() => navigate('/attendance')}>View all</button>
            </div>
            <div className="divide-y divide-gray-50">
              {recentCheckins.slice(0, 6).map((checkin) => (
                <div key={checkin.id} className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50/50 transition-colors">
                  <Avatar name={checkin.memberName} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">{checkin.memberName}</p>
                    <p className="text-xs text-text-muted">{checkin.checkInTime} · {branches.find(b => b.id === checkin.branchId)?.name.split(' ').slice(1).join(' ')}</p>
                  </div>
                  <Badge variant={checkin.status === 'present' ? 'success' : 'warning'} size="sm">
                    {checkin.status}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Expiring soon */}
        <motion.div {...fadeUp(0.55)}>
          <Card padding="none">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-text-primary">Expiring Soon</h3>
              <Badge variant="warning" size="sm">{expiringMembers.length}</Badge>
            </div>
            <div className="divide-y divide-gray-50">
              {expiringMembers.map((member) => (
                <div key={member.id} className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50/50 transition-colors">
                  <Avatar name={`${member.firstName} ${member.lastName}`} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">{member.firstName} {member.lastName}</p>
                    <p className="text-xs text-text-muted">Renews {new Date(member.renewalDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs h-7 px-2" onClick={() => toast({ type: 'success', title: 'Renewal Initiated', message: `Renewal reminder sent to ${member.firstName} ${member.lastName}` })}>
                    Renew
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Activity feed */}
        <motion.div {...fadeUp(0.6)}>
          <Card padding="none">
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-text-primary">Activity</h3>
            </div>
            <div className="p-3 space-y-3 max-h-[340px] overflow-y-auto scrollbar-thin">
              {activityFeed.slice(0, 8).map((item) => {
                const IconComponent = (() => {
                  const icons: Record<string, any> = { LogIn, CreditCard, UserPlus, Calendar, LogOut, UserCog, RefreshCw, TrendIcon, Megaphone };
                  return icons[item.icon] || Activity;
                })();
                return (
                  <div key={item.id} className="flex gap-3">
                    <div
                      className="h-7 w-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ backgroundColor: `${item.color}15` }}
                    >
                      <IconComponent className="h-3.5 w-3.5" style={{ color: item.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-text-primary">{item.title}</p>
                      <p className="text-xs text-text-muted truncate">{item.description}</p>
                    </div>
                    <span className="text-xs text-text-muted flex-shrink-0">
                      {new Date(item.timestamp).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export { Dashboard };
