import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign, AlertTriangle, CheckCircle2, CreditCard,
  Banknote, Smartphone, RefreshCw, Search, Download,
  ChevronLeft, ChevronRight, FileText, Clock
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { cn, formatCurrency } from '@/lib/utils';
import { Card, Badge, Button, Input, Select } from '@/components/ui';
import { payments, branches } from '@/data/mockData';
import type { PaymentStatus } from '@/data/mockData';

const statusConfig: Record<PaymentStatus, { variant: 'success' | 'warning' | 'danger' | 'muted' | 'info'; label: string }> = {
  paid: { variant: 'success', label: 'Paid' },
  pending: { variant: 'warning', label: 'Pending' },
  overdue: { variant: 'danger', label: 'Overdue' },
  failed: { variant: 'danger', label: 'Failed' },
  refunded: { variant: 'muted', label: 'Refunded' },
};

const methodIcons: Record<string, React.ReactNode> = {
  credit_card: <CreditCard className="h-4 w-4" />,
  cash: <Banknote className="h-4 w-4" />,
  bank_transfer: <RefreshCw className="h-4 w-4" />,
  digital_wallet: <Smartphone className="h-4 w-4" />,
};

const Payments = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [branchFilter, setBranchFilter] = useState('all');
  const [page, setPage] = useState(1);
  const perPage = 10;

  const filtered = useMemo(() => {
    return payments.filter((p) => {
      const matchSearch = p.memberName.toLowerCase().includes(search.toLowerCase()) || p.invoiceId.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'all' || p.status === statusFilter;
      const matchBranch = branchFilter === 'all' || p.branchId === branchFilter;
      return matchSearch && matchStatus && matchBranch;
    });
  }, [search, statusFilter, branchFilter]);

  const paginated = filtered.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  const stats = {
    total: payments.reduce((s, p) => s + p.amount, 0),
    paid: payments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0),
    pending: payments.filter(p => p.status === 'pending').reduce((s, p) => s + p.amount, 0),
    overdue: payments.filter(p => p.status === 'overdue').reduce((s, p) => s + p.amount, 0),
  };

  const methodSplit = [
    { name: 'Credit Card', value: payments.filter(p => p.method === 'credit_card').reduce((s, p) => s + p.amount, 0), fill: '#3b82f6' },
    { name: 'Bank Transfer', value: payments.filter(p => p.method === 'bank_transfer').reduce((s, p) => s + p.amount, 0), fill: '#10b981' },
    { name: 'Digital Wallet', value: payments.filter(p => p.method === 'digital_wallet').reduce((s, p) => s + p.amount, 0), fill: '#f59e0b' },
    { name: 'Cash', value: payments.filter(p => p.method === 'cash').reduce((s, p) => s + p.amount, 0), fill: '#94a3b8' },
  ];

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Total Revenue', value: formatCurrency(stats.total), icon: DollarSign, color: 'bg-blue-500' },
          { label: 'Collected', value: formatCurrency(stats.paid), icon: CheckCircle2, color: 'bg-emerald-500' },
          { label: 'Pending', value: formatCurrency(stats.pending), icon: Clock, color: 'bg-amber-500' },
          { label: 'Overdue', value: formatCurrency(stats.overdue), icon: AlertTriangle, color: 'bg-rose-500' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="p-4 flex items-center gap-3">
              <div className={cn('p-2.5 rounded-xl', s.color)}>
                <s.icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-text-muted">{s.label}</p>
                <p className="text-lg font-bold text-text-primary tab-numeric">{s.value}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Monthly revenue bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card padding="none">
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-text-primary">Revenue Overview</h3>
              <p className="text-xs text-text-muted">Monthly payment collection</p>
            </div>
            <div className="p-4">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart
                  data={[
                    { month: 'Jan', amount: 124500 }, { month: 'Feb', amount: 131200 },
                    { month: 'Mar', amount: 147150 }, { month: 'Apr', amount: 152300 },
                  ]}
                  margin={{ top: 4, right: 4, bottom: 0, left: -10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                  <Tooltip formatter={(value) => [formatCurrency(value as number), 'Revenue']} />
                  <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        {/* Payment methods */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Card padding="none">
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-text-primary">Payment Methods</h3>
              <p className="text-xs text-text-muted">Collection by payment type</p>
            </div>
            <div className="p-4 space-y-3">
              {methodSplit.map((m) => (
                <div key={m.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-text-secondary">{m.name}</span>
                    <span className="text-sm font-semibold text-text-primary tab-numeric">{formatCurrency(m.value)}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.round((m.value / stats.total) * 100)}%`,
                        backgroundColor: m.fill,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Transactions table */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card padding="none">
          <div className="p-4 border-b border-gray-100">
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-text-primary">Transactions</h3>
                <p className="text-xs text-text-muted">{filtered.length} records</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Input
                  icon={<Search className="h-4 w-4" />}
                  placeholder="Search by name or invoice..."
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                  className="w-52"
                />
                <Select
                  value={statusFilter}
                  onValueChange={(v) => { setStatusFilter(v); setPage(1); }}
                  options={[
                    { label: 'All Status', value: 'all' },
                    { label: 'Paid', value: 'paid' },
                    { label: 'Pending', value: 'pending' },
                    { label: 'Overdue', value: 'overdue' },
                    { label: 'Refunded', value: 'refunded' },
                  ]}
                  className="w-32"
                />
                <Select
                  value={branchFilter}
                  onValueChange={(v) => { setBranchFilter(v); setPage(1); }}
                  options={[
                    { label: 'All Branches', value: 'all' },
                    ...branches.map(b => ({ label: b.name.replace('FitCore ', ''), value: b.id })),
                  ]}
                  className="w-36"
                />
                <Button variant="outline" size="sm">
                  <Download className="h-3.5 w-3.5" />
                  Export
                </Button>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Invoice</th>
                  <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Member</th>
                  <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3 hidden md:table-cell">Plan</th>
                  <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3 hidden lg:table-cell">Date</th>
                  <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Amount</th>
                  <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Method</th>
                  <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Status</th>
                  <th className="text-right text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paginated.map((payment, i) => (
                  <motion.tr
                    key={payment.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <span className="text-xs font-mono text-text-muted">{payment.invoiceId}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium text-text-primary">{payment.memberName}</span>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className="text-sm text-text-secondary">{payment.planName}</span>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <span className="text-sm text-text-secondary tab-numeric">
                        {new Date(payment.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-semibold text-text-primary tab-numeric">{formatCurrency(payment.amount)}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5 text-text-secondary">
                        {methodIcons[payment.method]}
                        <span className="text-xs capitalize">{payment.method.replace('_', ' ')}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={statusConfig[payment.status].variant} size="sm">
                        {statusConfig[payment.status].label}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <FileText className="h-4 w-4" />
                      </Button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
            <p className="text-xs text-text-muted">
              Showing {((page - 1) * perPage) + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length}
            </p>
            <div className="flex items-center gap-1">
              <Button variant="outline" size="icon" className="h-8 w-8" disabled={page === 1} onClick={() => setPage(p => p - 1)}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Button
                  key={p}
                  variant={p === page ? 'primary' : 'outline'}
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setPage(p)}
                >
                  <span className="text-xs">{p}</span>
                </Button>
              ))}
              <Button variant="outline" size="icon" className="h-8 w-8" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export { Payments };
