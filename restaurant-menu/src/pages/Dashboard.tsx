import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShoppingBag, DollarSign, LayoutGrid, ChefHat, TrendingUp, Zap,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { StatCard } from '../components/ui/StatCard';
import { Badge } from '../components/ui/Badge';
import { Card, CardHeader, CardTitle } from '../components/ui/Card';
import {
  salesTrendData, hourlyData, categorySalesData,
  kitchenTickets, orders, activityFeed, dashboardStats
} from '../data/mockData';
import { formatCurrency, formatTime, getStatusColor } from '../lib/utils';

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{value: number; name: string; color: string}>; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-surface border border-default rounded-lg shadow-lg p-3 text-sm">
      <p className="font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>{label}</p>
      {payload.map((entry, i) => (
        <p key={i} style={{ color: 'var(--color-text-muted)' }}>
          <span style={{ color: entry.color }}>{entry.name}:</span> {entry.value}
        </p>
      ))}
    </div>
  );
};

export function Dashboard() {
  const [selectedBranch] = useState('All Branches');
  const branches = ['All Branches', 'City Center', 'Riverside Bistro', 'Urban Table House', 'Midtown Kitchen'];

  const recentOrders = orders.slice(0, 6);
  const activeTickets = kitchenTickets.filter((t) => t.status === 'new' || t.status === 'preparing');

  const stats = [
    { label: "Today's Revenue", value: formatCurrency(dashboardStats.todayRevenue), change: 12.5, sublabel: 'vs yesterday', icon: <DollarSign size={18} /> },
    { label: 'Orders Today', value: dashboardStats.todayOrders.toString(), change: 8.2, sublabel: 'vs yesterday', icon: <ShoppingBag size={18} /> },
    { label: 'Active Tables', value: `${dashboardStats.activeTables}/${10}`, change: 0, sublabel: '5 occupied', icon: <LayoutGrid size={18} /> },
    { label: 'Avg Order Value', value: formatCurrency(dashboardStats.avgOrderValue), change: -2.1, sublabel: 'vs yesterday', icon: <TrendingUp size={18} /> },
    { label: 'Kitchen Tickets', value: activeTickets.length.toString(), change: 0, sublabel: 'preparing now', icon: <ChefHat size={18} /> },
    { label: 'Completion Rate', value: `${dashboardStats.completionRate}%`, change: 3.1, sublabel: 'this week', icon: <Zap size={18} /> },
  ];

  const statusBadge = (status: string) => {
    const color = getStatusColor(status);
    return <Badge variant={color as any} dot>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>;
  };

  return (
    <div className="space-y-6 max-w-[1400px]">
      {/* Branch Filter */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>Good evening, Maria</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} — Here&apos;s what&apos;s happening today
          </p>
        </div>
        <select
          value={selectedBranch}
          className="h-9 px-3 rounded-xl text-sm outline-none transition-all bg-glass border border-default"
          style={{ color: 'var(--color-text-primary)' }}
        >
          {branches.map((b) => <option key={b} value={b}>{b}</option>)}
        </select>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat, i) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            change={stat.change}
            sublabel={stat.sublabel}
            icon={stat.icon}
            delay={i * 0.05}
          />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 bg-surface border border-default rounded-2xl p-5 shadow-sm"
        >
          <CardHeader>
            <div>
              <CardTitle>Sales Trend</CardTitle>
              <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>Revenue over the past week</p>
            </div>
            <Badge variant="success" dot>+12.5%</Badge>
          </CardHeader>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={salesTrendData}>
              <defs>
                <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2.5} fill="url(#salesGradient)" dot={false} />
              <Bar dataKey="orders" fill="#10b981" opacity={0.3} radius={[4, 4, 0, 0]} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-surface border border-default rounded-2xl p-5 shadow-sm"
        >
          <CardHeader>
            <CardTitle>Category Mix</CardTitle>
            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>By sales volume</p>
          </CardHeader>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={categorySalesData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {categorySalesData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-2">
            {categorySalesData.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>{item.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-surface border border-default rounded-2xl p-5 shadow-sm"
        >
          <CardHeader>
            <CardTitle>Busy Hours</CardTitle>
            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Today&apos;s order volume</p>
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

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-surface border border-default rounded-2xl p-5 shadow-sm"
        >
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <a href="/orders" className="text-xs" style={{ color: 'var(--color-primary)' }}>View all</a>
          </CardHeader>
          <div className="space-y-3">
            {recentOrders.map((order, i) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
                className="flex items-center justify-between py-2.5 border-b border-default last:border-0"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-glass flex items-center justify-center shrink-0" style={{ color: 'var(--color-text-muted)' }}>
                    <ShoppingBag size={14} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{order.id}</p>
                    <p className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                      {order.table ? `Table ${order.table} · ` : ''}{order.source}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <p className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{formatCurrency(order.total)}</p>
                  {statusBadge(order.status)}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Third Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="bg-surface border border-default rounded-2xl p-5 shadow-sm"
        >
          <CardHeader>
            <CardTitle>Live Kitchen</CardTitle>
            <a href="/kitchen" className="text-xs" style={{ color: 'var(--color-primary)' }}>Open KDS</a>
          </CardHeader>
          <div className="space-y-3">
            {kitchenTickets.map((ticket) => (
              <div
                key={ticket.id}
                className="flex items-center justify-between p-3 rounded-xl bg-glass border border-default"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${ticket.status === 'new' ? 'animate-pulse' : ticket.status === 'preparing' ? 'animate-pulse' : ''}`}
                    style={{ backgroundColor: ticket.status === 'new' ? 'var(--color-info)' : ticket.status === 'preparing' ? 'var(--color-warning)' : 'var(--color-success)' }}
                  />
                  <div>
                    <p className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>{ticket.orderId}</p>
                    <p className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
                      {ticket.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono" style={{ color: 'var(--color-text-muted)' }}>{ticket.elapsed}m</span>
                  {statusBadge(ticket.status)}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-surface border border-default rounded-2xl p-5 shadow-sm"
        >
          <CardHeader>
            <CardTitle>Activity Feed</CardTitle>
            <Badge variant="success" dot>Live</Badge>
          </CardHeader>
          <div className="space-y-3">
            {activityFeed.slice(0, 8).map((item) => (
              <div key={item.id} className="flex items-start gap-3 py-2">
                <div className="w-6 h-6 rounded-full bg-glass flex items-center justify-center shrink-0 mt-0.5">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.type === 'order' ? 'var(--color-primary)' : item.type === 'payment' ? 'var(--color-success)' : item.type === 'kitchen' ? 'var(--color-warning)' : 'var(--color-info)' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-primary)' }}>{item.message}</p>
                  <p className="text-[10px] mt-1" style={{ color: 'var(--color-text-muted)' }}>
                    {new Date(item.time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="bg-glass backdrop-blur-xl border border-default/20 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex items-center gap-6">
          <div>
            <p className="text-[10px] uppercase tracking-wider font-semibold" style={{ color: 'var(--color-text-muted)' }}>Busiest Hour</p>
            <p className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>{dashboardStats.busyHour}</p>
          </div>
          <div className="w-px h-8" style={{ backgroundColor: 'var(--color-border)' }} />
          <div>
            <p className="text-[10px] uppercase tracking-wider font-semibold" style={{ color: 'var(--color-text-muted)' }}>Avg Prep Time</p>
            <p className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>{dashboardStats.avgPrepTime} min</p>
          </div>
          <div className="w-px h-8" style={{ backgroundColor: 'var(--color-border)' }} />
          <div>
            <p className="text-[10px] uppercase tracking-wider font-semibold" style={{ color: 'var(--color-text-muted)' }}>Customer Rating</p>
            <p className="text-lg font-bold flex items-center gap-1" style={{ color: 'var(--color-text-primary)' }}>
              {dashboardStats.customerRating}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="info" dot>
            {dashboardStats.pendingOrders} pending orders
          </Badge>
          <Badge variant="warning" dot>
            {dashboardStats.newOrdersToday} new today
          </Badge>
        </div>
      </motion.div>
    </div>
  );
}
