import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search, Download, RefreshCw, CheckCircle2, XCircle, AlertCircle
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Drawer } from '../components/ui/Modal';
import { Select } from '../components/ui/Select';
import { DataTable } from '../components/ui/Table';
import { orders } from '../data/mockData';
import { formatCurrency, formatTime, formatDateTime, getStatusColor } from '../lib/utils';
import { APP_CONFIG } from '../config/appConfig';

export function Orders() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<typeof orders[number] | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const filteredOrders = orders.filter((o) => {
    const matchesSearch = o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.waiter?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (o.table?.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    const matchesSource = sourceFilter === 'all' || o.source === sourceFilter;
    const matchesPayment = paymentFilter === 'all' || o.paymentStatus === paymentFilter;
    return matchesSearch && matchesStatus && matchesSource && matchesPayment;
  });

  const paginatedOrders = filteredOrders.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const totalPages = Math.ceil(filteredOrders.length / pageSize);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 size={12} style={{ color: 'var(--color-success)' }} />;
      case 'cancelled': return <XCircle size={12} style={{ color: 'var(--color-danger)' }} />;
      default: return <AlertCircle size={12} style={{ color: 'var(--color-warning)' }} />;
    }
  };

  const statusBadge = (status: string) => {
    const color = getStatusColor(status);
    return <Badge variant={color as any} dot>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>;
  };

  const sourceBadge = (source: string) => {
    const variants: Record<string, any> = {
      'QR Scan': 'info', 'Waiter': 'primary', 'Counter': 'default', 'Online': 'success'
    };
    return <Badge variant={variants[source] || 'default'}>{source}</Badge>;
  };

  const columns = [
    {
      key: 'id',
      header: 'Order ID',
      render: (o: typeof orders[number]) => (
        <span className="font-mono text-xs font-semibold" style={{ color: 'var(--color-primary)' }}>{o.id}</span>
      ),
    },
    {
      key: 'table',
      header: 'Table / Source',
      render: (o: typeof orders[number]) => (
        <div className="flex items-center gap-2">
          <span className="text-sm" style={{ color: 'var(--color-text-primary)' }}>{o.table ? `Table ${o.table}` : '—'}</span>
          {sourceBadge(o.source)}
        </div>
      ),
    },
    {
      key: 'items',
      header: 'Items',
      render: (o: typeof orders[number]) => (
        <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{o.items.length} item{o.items.length !== 1 ? 's' : ''}</span>
      ),
    },
    {
      key: 'total',
      header: 'Total',
      render: (o: typeof orders[number]) => (
        <span className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{formatCurrency(o.total)}</span>
      ),
    },
    {
      key: 'payment',
      header: 'Payment',
      render: (o: typeof orders[number]) => (
        <Badge variant={o.paymentStatus === 'paid' ? 'success' : o.paymentStatus === 'refunded' ? 'danger' : 'warning'}>
          {o.paymentMethod || 'Pending'}
        </Badge>
      ),
    },
    {
      key: 'waiter',
      header: 'Waiter',
      render: (o: typeof orders[number]) => (
        <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{o.waiter || '—'}</span>
      ),
    },
    {
      key: 'time',
      header: 'Time',
      render: (o: typeof orders[number]) => (
        <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{formatTime(o.createdAt)}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (o: typeof orders[number]) => statusBadge(o.status),
    },
  ];

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>Orders</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{filteredOrders.length} orders found</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" leftIcon={<Download size={13} />}>Export</Button>
          <Button variant="secondary" size="sm" leftIcon={<RefreshCw size={13} />}>Refresh</Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex-1 min-w-[200px] max-w-sm">
          <Input
            placeholder="Search by order ID, table, waiter..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            leftIcon={<Search size={14} />}
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={setStatusFilter}
          options={[
            { value: 'all', label: 'All Status' },
            ...APP_CONFIG.orderStatuses.map((s) => ({ value: s.value, label: s.label }))
          ]}
          size="sm"
        />
        <Select
          value={sourceFilter}
          onValueChange={setSourceFilter}
          options={[
            { value: 'all', label: 'All Sources' },
            ...APP_CONFIG.orderSources.map((s) => ({ value: s, label: s }))
          ]}
          size="sm"
        />
        <Select
          value={paymentFilter}
          onValueChange={setPaymentFilter}
          options={[
            { value: 'all', label: 'All Payments' },
            ...APP_CONFIG.paymentStatuses.map((s) => ({ value: s.value, label: s.label }))
          ]}
          size="sm"
        />
      </div>

      {/* Orders Table */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <DataTable
          data={paginatedOrders}
          columns={columns}
          onRowClick={setSelectedOrder}
          emptyMessage="No orders found"
        />
      </motion.div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
          Showing {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, filteredOrders.length)} of {filteredOrders.length}
        </p>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="w-8 h-8 rounded-xl flex items-center justify-center transition-colors cursor-pointer"
            style={{ color: 'var(--color-text-muted)' }}
          >
            ‹
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className="w-8 h-8 rounded-xl text-xs font-medium transition-colors cursor-pointer"
              style={
                currentPage === page
                  ? { backgroundColor: 'var(--color-primary)', color: 'var(--color-text-inverse)' }
                  : { color: 'var(--color-text-muted)' }
              }
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="w-8 h-8 rounded-xl flex items-center justify-center transition-colors cursor-pointer"
            style={{ color: 'var(--color-text-muted)' }}
          >
            ›
          </button>
        </div>
      </div>

      {/* Order Detail Drawer */}
      <Drawer
        open={!!selectedOrder}
        onOpenChange={(open) => { if (!open) setSelectedOrder(null); }}
        title={`Order ${selectedOrder?.id || ''}`}
        width="520px"
      >
        {selectedOrder && (
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-xl bg-glass border border-default">
              <div>
                <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Status</p>
                <div className="flex items-center gap-2 mt-1">
                  {getStatusIcon(selectedOrder.status)}
                  <span className="text-sm font-semibold capitalize" style={{ color: 'var(--color-text-primary)' }}>{selectedOrder.status}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Order Total</p>
                <p className="text-xl font-bold" style={{ color: 'var(--color-text-primary)' }}>{formatCurrency(selectedOrder.total)}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-wider font-semibold mb-1" style={{ color: 'var(--color-text-muted)' }}>Table</p>
                <p className="text-sm" style={{ color: 'var(--color-text-primary)' }}>{selectedOrder.table || 'N/A'}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider font-semibold mb-1" style={{ color: 'var(--color-text-muted)' }}>Source</p>
                {sourceBadge(selectedOrder.source)}
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider font-semibold mb-1" style={{ color: 'var(--color-text-muted)' }}>Waiter</p>
                <p className="text-sm" style={{ color: 'var(--color-text-primary)' }}>{selectedOrder.waiter || 'N/A'}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider font-semibold mb-1" style={{ color: 'var(--color-text-muted)' }}>Time</p>
                <p className="text-sm" style={{ color: 'var(--color-text-primary)' }}>{formatDateTime(selectedOrder.createdAt)}</p>
              </div>
            </div>

            {/* Timeline */}
            <div>
              <p className="text-[10px] uppercase tracking-wider font-semibold mb-3" style={{ color: 'var(--color-text-muted)' }}>Timeline</p>
              <div className="space-y-3">
                {[
                  { label: 'Order Placed', active: true },
                  { label: 'Confirmed', active: ['confirmed', 'preparing', 'ready', 'served', 'completed'].includes(selectedOrder.status) },
                  { label: 'Preparing', active: ['preparing', 'ready', 'served', 'completed'].includes(selectedOrder.status) },
                  { label: 'Ready', active: ['ready', 'served', 'completed'].includes(selectedOrder.status) },
                  { label: 'Completed', active: selectedOrder.status === 'completed' },
                ].map((step, i) => (
                  <div key={step.label} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: step.active ? 'var(--color-primary)' : 'var(--color-border)' }} />
                    {i < 4 && <div className="flex-1 h-px" style={{ backgroundColor: step.active ? 'var(--color-primary)' : 'var(--color-border)', opacity: step.active ? 0.3 : 1 }} />}
                    <div className="flex-1">
                      <p className="text-xs font-medium" style={{ color: step.active ? 'var(--color-text-primary)' : 'var(--color-text-muted)' }}>{step.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Items */}
            <div>
              <p className="text-[10px] uppercase tracking-wider font-semibold mb-3" style={{ color: 'var(--color-text-muted)' }}>Items</p>
              <div className="space-y-2">
                {selectedOrder.items.map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-glass border border-default">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center" style={{ backgroundColor: 'var(--color-primary-soft)', color: 'var(--color-primary)' }}>{item.qty}</span>
                      <span className="text-sm" style={{ color: 'var(--color-text-primary)' }}>{item.name}</span>
                    </div>
                    <span className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{formatCurrency(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bill Summary */}
            <div className="p-4 rounded-xl bg-glass border border-default space-y-2">
              <div className="flex justify-between text-sm">
                <span style={{ color: 'var(--color-text-muted)' }}>Subtotal</span>
                <span style={{ color: 'var(--color-text-primary)' }}>{formatCurrency(selectedOrder.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: 'var(--color-text-muted)' }}>Tax</span>
                <span style={{ color: 'var(--color-text-primary)' }}>{formatCurrency(selectedOrder.tax)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold pt-2 border-t border-default">
                <span style={{ color: 'var(--color-text-primary)' }}>Total</span>
                <span style={{ color: 'var(--color-primary)' }}>{formatCurrency(selectedOrder.total)}</span>
              </div>
              {selectedOrder.paymentMethod && (
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--color-text-muted)' }}>Paid via</span>
                  <Badge variant={selectedOrder.paymentStatus === 'paid' ? 'success' : 'danger'}>{selectedOrder.paymentMethod}</Badge>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-2">
              {selectedOrder.status === 'new' && (
                <Button size="sm" onClick={() => setSelectedOrder({ ...selectedOrder, status: 'confirmed' })}>Confirm Order</Button>
              )}
              {['confirmed', 'preparing'].includes(selectedOrder.status) && (
                <Button size="sm" onClick={() => setSelectedOrder({ ...selectedOrder, status: 'ready' })}>Mark Ready</Button>
              )}
              {selectedOrder.status === 'ready' && (
                <Button size="sm" onClick={() => setSelectedOrder({ ...selectedOrder, status: 'served' })}>Mark Served</Button>
              )}
              {['served', 'preparing'].includes(selectedOrder.status) && (
                <Button size="sm" variant="danger">Cancel Order</Button>
              )}
              <Button size="sm" variant="secondary" className="ml-auto">Print Bill</Button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
