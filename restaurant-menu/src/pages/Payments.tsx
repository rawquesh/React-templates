import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search, Download, DollarSign, CreditCard, Smartphone, Banknote, Wallet
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Select } from '../components/ui/Select';
import { DataTable } from '../components/ui/Table';
import {
  PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip
} from 'recharts';
import { payments, paymentMethodData } from '../data/mockData';
import { formatCurrency, formatDateTime } from '../lib/utils';
import { APP_CONFIG } from '../config/appConfig';

const methodIcons: Record<string, any> = {
  Card: CreditCard,
  UPI: Smartphone,
  Cash: Banknote,
  Wallet: Wallet,
};

const statusConfig: Record<string, any> = {
  paid: 'success',
  pending: 'warning',
  refunded: 'danger',
  failed: 'danger',
};

export function Payments() {
  const [searchQuery, setSearchQuery] = useState('');
  const [methodFilter, setMethodFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredPayments = payments.filter((p) => {
    const matchesSearch = p.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.customer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMethod = methodFilter === 'all' || p.method === methodFilter;
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesSearch && matchesMethod && matchesStatus;
  });

  const totalRevenue = payments.filter((p) => p.status === 'paid').reduce((a, p) => a + p.amount, 0);
  const pendingAmount = payments.filter((p) => p.status === 'pending').reduce((a, p) => a + p.amount, 0);
  const refundedAmount = payments.filter((p) => p.status === 'refunded').reduce((a, p) => a + p.amount, 0);

  const columns = [
    {
      key: 'orderId',
      header: 'Transaction',
      render: (p: typeof payments[number]) => {
        const Icon = methodIcons[p.method] || CreditCard;
        return (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-glass flex items-center justify-center" style={{ color: 'var(--color-text-muted)' }}>
              <Icon size={14} />
            </div>
            <div>
              <p className="text-xs font-mono font-semibold" style={{ color: 'var(--color-primary)' }}>{p.orderId}</p>
              <p className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>{p.customer}</p>
            </div>
          </div>
        );
      },
    },
    {
      key: 'method',
      header: 'Method',
      render: (p: typeof payments[number]) => (
        <div className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--color-text-muted)' }}>
          {p.method}
          {p.cardLast4 && <span className="font-mono text-[10px]">****{p.cardLast4}</span>}
        </div>
      ),
    },
    {
      key: 'amount',
      header: 'Amount',
      render: (p: typeof payments[number]) => (
        <span className="text-sm font-semibold" style={{ color: p.status === 'refunded' ? 'var(--color-danger)' : 'var(--color-text-primary)', textDecoration: p.status === 'refunded' ? 'line-through' : 'none' }}>
          {formatCurrency(p.amount)}
        </span>
      ),
    },
    {
      key: 'branch',
      header: 'Branch',
      render: (p: typeof payments[number]) => (
        <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{p.branchId === 'b1' ? 'City Center' : p.branchId === 'b2' ? 'Riverside Bistro' : 'Urban Table House'}</span>
      ),
    },
    {
      key: 'time',
      header: 'Processed',
      render: (p: typeof payments[number]) => (
        <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{formatDateTime(p.processedAt)}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (p: typeof payments[number]) => (
        <Badge variant={statusConfig[p.status] || 'default'}>
          <span className="capitalize">{p.status}</span>
        </Badge>
      ),
    },
  ];

  const dailyData = [
    { day: 'Mon', amount: 3200 }, { day: 'Tue', amount: 2850 },
    { day: 'Wed', amount: 4100 }, { day: 'Thu', amount: 3650 },
    { day: 'Fri', amount: 5200 }, { day: 'Sat', amount: 6100 },
    { day: 'Sun', amount: 4872 },
  ];

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>Payments</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{payments.length} transactions</p>
        </div>
        <Button variant="secondary" leftIcon={<Download size={13} />}>Export</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: formatCurrency(totalRevenue), color: 'var(--color-success)' },
          { label: 'Pending', value: formatCurrency(pendingAmount), color: 'var(--color-warning)' },
          { label: 'Refunded', value: formatCurrency(refundedAmount), color: 'var(--color-danger)' },
          { label: 'Transactions', value: payments.length.toString(), color: 'var(--color-primary)' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-surface border border-default rounded-2xl p-4 shadow-sm"
          >
            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{s.label}</p>
            <p className="text-xl font-bold mt-1" style={{ color: s.color }}>{s.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Payment Method Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-surface border border-default rounded-2xl p-5 shadow-sm"
        >
          <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-primary)' }}>Payment Methods</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={paymentMethodData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={3}
                dataKey="amount"
              >
                {paymentMethodData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {paymentMethodData.map((m) => (
              <div key={m.method} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: m.color }} />
                  <span style={{ color: 'var(--color-text-muted)' }}>{m.method}</span>
                </div>
                <span className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>{formatCurrency(m.amount)}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Daily Volume */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="lg:col-span-2 bg-surface border border-default rounded-2xl p-5 shadow-sm"
        >
          <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-primary)' }}>Daily Volume</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
              <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Input
          placeholder="Search by order ID or customer..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          leftIcon={<Search size={14} />}
          className="max-w-sm"
        />
        <Select
          value={methodFilter}
          onValueChange={setMethodFilter}
          options={[
            { value: 'all', label: 'All Methods' },
            ...APP_CONFIG.paymentMethods.map((m) => ({ value: m, label: m }))
          ]}
          size="sm"
        />
        <Select
          value={statusFilter}
          onValueChange={setStatusFilter}
          options={[
            { value: 'all', label: 'All Status' },
            { value: 'paid', label: 'Paid' },
            { value: 'pending', label: 'Pending' },
            { value: 'refunded', label: 'Refunded' },
            { value: 'failed', label: 'Failed' },
          ]}
          size="sm"
        />
      </div>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <DataTable data={filteredPayments} columns={columns} emptyMessage="No transactions found" />
      </motion.div>
    </div>
  );
}
