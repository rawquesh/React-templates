import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart, LineChart, AreaChart, Area,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import {
  Download, ShoppingBag, DollarSign, TrendingUp, Clock, FileText, RefreshCw
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Select } from '../components/ui/Select';
import { Badge } from '../components/ui/Badge';
import { CardHeader, CardTitle } from '../components/ui/Card';
import { StatCard } from '../components/ui/StatCard';
import { salesTrendData, weeklyRevenueData, categorySalesData, menuItems, hourlyData } from '../data/mockData';
import { formatCurrency } from '../lib/utils';

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{value: number; name: string; color: string}>; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-surface border border-default rounded-lg shadow-lg p-3 text-sm">
      <p className="font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>{label}</p>
      {payload.map((entry, i) => (
        <p key={i} style={{ color: 'var(--color-text-muted)' }}>
          <span style={{ color: entry.color }}>{entry.name}:</span> {typeof entry.value === 'number' && entry.value > 100 ? formatCurrency(entry.value) : entry.value}
        </p>
      ))}
    </div>
  );
};

export function Reports() {
  const [dateRange, setDateRange] = useState('7d');

  const topItems = menuItems
    .filter((m) => m.isBestseller)
    .slice(0, 5)
    .map((m) => ({ name: m.name, orders: Math.floor(Math.random() * 50) + 20, revenue: m.price * (Math.floor(Math.random() * 50) + 20), category: m.categoryId }));

  const reportStats = [
    { label: 'Total Revenue', value: '$16,144.50', change: 12.5, icon: <DollarSign size={18} /> },
    { label: 'Total Orders', value: '214', change: 8.2, icon: <ShoppingBag size={18} /> },
    { label: 'Avg Order Value', value: '$75.44', change: 3.1, icon: <TrendingUp size={18} /> },
    { label: 'Table Turnover', value: '3.4x', change: -1.2, icon: <Clock size={18} /> },
  ];

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>Reports & Analytics</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>Comprehensive business insights and performance metrics</p>
        </div>
        <div className="flex gap-2">
          <Select
            value={dateRange}
            onValueChange={setDateRange}
            options={[
              { value: '7d', label: 'Last 7 Days' },
              { value: '30d', label: 'Last 30 Days' },
              { value: '90d', label: 'Last 90 Days' },
              { value: 'ytd', label: 'Year to Date' },
            ]}
            size="sm"
          />
          <Button variant="secondary" leftIcon={<Download size={13} />}>Export</Button>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {reportStats.map((s, i) => (
          <StatCard key={s.label} label={s.label} value={s.value} change={s.change} icon={s.icon} delay={i * 0.05} />
        ))}
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-surface border border-default rounded-2xl p-5 shadow-sm">
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
            <Badge variant="success" dot>+12.5% vs last period</Badge>
          </CardHeader>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={weeklyRevenueData}>
              <defs>
                <linearGradient id="revGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2.5} fill="url(#revGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="bg-surface border border-default rounded-2xl p-5 shadow-sm">
          <CardHeader>
            <CardTitle>Order Volume</CardTitle>
            <Badge variant="info" dot>458 orders</Badge>
          </CardHeader>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={weeklyRevenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="orders" stroke="#10b981" strokeWidth={2.5} dot={{ fill: '#10b981', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Secondary Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="lg:col-span-2 bg-surface border border-default rounded-2xl p-5 shadow-sm">
          <CardHeader>
            <CardTitle>Top Selling Items</CardTitle>
            <Badge variant="primary">This Week</Badge>
          </CardHeader>
          <div className="space-y-3">
            {topItems.map((item, i) => (
              <div key={item.name} className="flex items-center gap-3">
                <span className="text-xs font-bold w-5" style={{ color: 'var(--color-text-muted)' }}>#{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate" style={{ color: 'var(--color-text-primary)' }}>{item.name}</p>
                  <div className="h-1.5 rounded-full mt-1.5 overflow-hidden" style={{ backgroundColor: 'var(--color-border)' }}>
                    <div className="h-full rounded-full" style={{ width: `${100 - i * 15}%`, backgroundColor: 'var(--color-primary)' }} />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>{item.orders} orders</p>
                  <p className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>{formatCurrency(item.revenue)}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="bg-surface border border-default rounded-2xl p-5 shadow-sm">
          <CardHeader><CardTitle>Category Sales</CardTitle></CardHeader>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={categorySalesData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={3} dataKey="value">
                {categorySalesData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-2">
            {categorySalesData.map((c) => (
              <div key={c.name} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: c.color }} />
                <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>{c.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Hourly Pattern */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="bg-surface border border-default rounded-2xl p-5 shadow-sm">
        <CardHeader>
          <CardTitle>Hourly Order Pattern</CardTitle>
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Average orders per hour</p>
        </CardHeader>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={hourlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
            <XAxis dataKey="hour" tick={{ fontSize: 9, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="orders" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Export Actions */}
      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" leftIcon={<FileText size={13} />}>Export PDF Report</Button>
        <Button variant="secondary" leftIcon={<Download size={13} />}>Export CSV Data</Button>
        <Button variant="secondary" leftIcon={<RefreshCw size={13} />}>Refresh Data</Button>
      </div>
    </div>
  );
}
