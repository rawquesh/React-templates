import { useState, useMemo } from 'react';
import {
  Plus,
  Download,
  Eye,
  Truck,
  XCircle,
  RefreshCw,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Card } from '../components/ui/Card';
import { Pagination } from '../components/ui/Pagination';
import { SearchInput, Input, Select } from '../components/ui/Input';
import { Table } from '../components/ui/Table';
import { Modal } from '../components/ui/Modal';
import { Dropdown } from '../components/ui/Dropdown';
import { PageHeader, FilterBar } from '../components/ui/FilterBar';
import { useToast } from '../components/ui/Toast';
import { exportToCSV } from '../utils/export';
import { orders as initialOrders, type Order } from '../data/orders';

const PAGE_SIZE = 15;

const statusTabs = [
  { id: 'all', label: 'All Orders', count: initialOrders.length },
  { id: 'pending', label: 'Pending', count: initialOrders.filter(o => o.status === 'pending').length },
  { id: 'processing', label: 'Processing', count: initialOrders.filter(o => o.status === 'processing').length },
  { id: 'shipped', label: 'Shipped', count: initialOrders.filter(o => o.status === 'shipped').length },
  { id: 'delivered', label: 'Delivered', count: initialOrders.filter(o => o.status === 'delivered').length },
  { id: 'cancelled', label: 'Cancelled', count: initialOrders.filter(o => o.status === 'cancelled').length },
];

const paymentMethodLabels: Record<string, string> = {
  card: 'Credit Card',
  paypal: 'PayPal',
  bank: 'Bank Transfer',
  cod: 'Cash on Delivery',
};

export default function Orders() {
  const { toast } = useToast();
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [sortKey, setSortKey] = useState<keyof Order>('date');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [showNewOrderModal, setShowNewOrderModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [statusUpdateId, setStatusUpdateId] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState<Order['status']>('pending');

  const filteredOrders = useMemo(() => {
    let result = [...orders];
    if (activeTab !== 'all') result = result.filter((o) => o.status === activeTab);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (o) => o.orderNumber.toLowerCase().includes(q) || o.customer.name.toLowerCase().includes(q) || o.customer.email.toLowerCase().includes(q)
      );
    }
    if (statusFilter) result = result.filter((o) => o.status === statusFilter);
    if (paymentFilter) result = result.filter((o) => o.paymentStatus === paymentFilter);
    if (dateFrom) result = result.filter((o) => new Date(o.date) >= new Date(dateFrom));
    if (dateTo) result = result.filter((o) => new Date(o.date) <= new Date(dateTo));
    result.sort((a, b) => {
      let aVal: string | number = a[sortKey] as string | number;
      let bVal: string | number = b[sortKey] as string | number;
      if (sortKey === 'date') { aVal = new Date(a.date).getTime(); bVal = new Date(b.date).getTime(); }
      if (typeof aVal === 'string') return sortDir === 'asc' ? aVal.localeCompare(bVal as string) : (bVal as string).localeCompare(aVal);
      return sortDir === 'asc' ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number);
    });
    return result;
  }, [orders, activeTab, search, statusFilter, paymentFilter, dateFrom, dateTo, sortKey, sortDir]);

  const paginatedOrders = filteredOrders.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const activeFilters = [
    statusFilter && { id: 'status', label: `Status: ${statusFilter}` },
    paymentFilter && { id: 'payment', label: `Payment: ${paymentFilter}` },
    dateFrom && { id: 'dateFrom', label: `From: ${dateFrom}` },
    dateTo && { id: 'dateTo', label: `To: ${dateTo}` },
  ].filter(Boolean) as { id: string; label: string }[];

  const clearFilters = () => {
    setSearch(''); setStatusFilter(''); setPaymentFilter(''); setDateFrom(''); setDateTo(''); setCurrentPage(1);
  };

  const handleSort = (key: string) => {
    if (sortKey === key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key as keyof Order); setSortDir('desc'); }
  };

  const handleSelect = (id: string, checked: boolean) => {
    const next = new Set(selectedIds);
    checked ? next.add(id) : next.delete(id);
    setSelectedIds(next);
  };

  const handleSelectAll = (checked: boolean) => {
    setSelectedIds(checked ? new Set(paginatedOrders.map((o) => o.id)) : new Set());
  };

  const handleExport = () => {
    const rows = filteredOrders.map((o) => ({
      orderNumber: o.orderNumber,
      customer: o.customer.name,
      email: o.customer.email,
      date: new Date(o.date).toLocaleDateString(),
      status: o.status,
      paymentStatus: o.paymentStatus,
      items: o.items.length,
      total: o.total.toFixed(2),
    }));
    exportToCSV(rows, [
      { key: 'orderNumber' as keyof typeof rows[0], header: 'Order #' },
      { key: 'customer' as keyof typeof rows[0], header: 'Customer' },
      { key: 'email' as keyof typeof rows[0], header: 'Email' },
      { key: 'date' as keyof typeof rows[0], header: 'Date' },
      { key: 'status' as keyof typeof rows[0], header: 'Status' },
      { key: 'paymentStatus' as keyof typeof rows[0], header: 'Payment' },
      { key: 'items' as keyof typeof rows[0], header: 'Items' },
      { key: 'total' as keyof typeof rows[0], header: 'Total' },
    ], 'orders');
    toast('Orders exported as CSV');
  };

  const handleBulkStatusUpdate = (status: Order['status']) => {
    setOrders(orders.map((o) => selectedIds.has(o.id) ? { ...o, status } : o));
    toast(`${selectedIds.size} order(s) updated to "${status}"`);
    setSelectedIds(new Set());
  };

  const handleSingleStatusUpdate = (id: string, status: Order['status']) => {
    setOrders(orders.map((o) => o.id === id ? { ...o, status } : o));
    toast(`Order status updated to "${status}"`);
  };

  const handleCancelOrder = (id: string) => {
    setOrders(orders.map((o) => o.id === id ? { ...o, status: 'cancelled' } : o));
    toast('Order cancelled');
  };

  const handleNewOrder = () => {
    toast('Order created successfully — pending payment', 'info');
    setShowNewOrderModal(false);
  };

  const columns = [
    {
      key: 'order',
      header: 'Order',
      width: '220px',
      render: (order: Order) => (
        <div className="flex items-center gap-3">
          <Avatar src={order.customer.avatar} name={order.customer.name} size="sm" />
          <div className="min-w-0">
            <p className="font-medium text-sm text-[var(--color-text)]">{order.customer.name}</p>
            <p className="text-xs text-[var(--color-text-muted)]">{order.orderNumber}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'date',
      header: 'Date',
      width: '140px',
      sortable: true,
      render: (order: Order) => (
        <span className="text-sm text-[var(--color-text-secondary)]">
          {new Date(order.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </span>
      ),
    },
    {
      key: 'items',
      header: 'Items',
      width: '80px',
      align: 'center' as const,
      render: (order: Order) => <span className="text-sm font-medium text-[var(--color-text)]">{order.items.length}</span>,
    },
    {
      key: 'total',
      header: 'Total',
      width: '110px',
      align: 'right' as const,
      sortable: true,
      render: (order: Order) => <span className="text-sm font-semibold text-[var(--color-text)]">${order.total.toFixed(2)}</span>,
    },
    {
      key: 'payment',
      header: 'Payment',
      width: '140px',
      render: (order: Order) => (
        <div className="flex items-center gap-2">
          <Badge variant={order.paymentStatus as 'paid' | 'pending' | 'refunded' | 'failed'} size="sm" dot>
            {order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
          </Badge>
          <span className="text-xs text-[var(--color-text-muted)] hidden xl:block">{paymentMethodLabels[order.paymentMethod]}</span>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      width: '140px',
      render: (order: Order) => (
        <Badge variant={order.status as 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'} size="sm" dot>
          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: '',
      width: '48px',
      align: 'right' as const,
      render: (order: Order) => (
        <div className="flex items-center gap-1 justify-end">
          <button
            className="p-1.5 rounded-[var(--radius)] text-[var(--color-text-muted)] hover:bg-[var(--color-neutral-100)] hover:text-[var(--color-text)] transition-colors cursor-pointer"
            title="View details"
          >
            <Eye className="w-4 h-4" />
          </button>
          <Dropdown
            align="right"
            items={[
              { id: 'status', label: 'Update Status', icon: <RefreshCw className="w-4 h-4" />, onClick: () => { setStatusUpdateId(order.id); setNewStatus(order.status); setShowStatusModal(true); } },
              { id: 'track', label: 'Track Shipment', icon: <Truck className="w-4 h-4" />, onClick: () => toast('Opening tracking for ' + order.trackingNumber, 'info') },
              { id: 'div1', label: '', divider: true },
              { id: 'cancel', label: 'Cancel Order', icon: <XCircle className="w-4 h-4" />, onClick: () => handleCancelOrder(order.id), danger: true },
            ]}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="max-w-[1400px] mx-auto">
      <PageHeader
        title="Orders"
        description="Manage and track all customer orders"
        actions={
          <Button icon={<Plus className="w-4 h-4" />} onClick={() => setShowNewOrderModal(true)}>
            New Order
          </Button>
        }
      />

      {/* Filters */}
      <Card className="mt-6" padding="none">
        <div className="p-4 border-b border-[var(--color-border)]">
          <div className="flex items-center gap-1 overflow-x-auto pb-2 -mb-2">
            {statusTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setCurrentPage(1); }}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-150 cursor-pointer ${
                  activeTab === tab.id ? 'bg-[var(--color-primary)] text-white' : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-neutral-100)]'
                }`}
              >
                {tab.label}
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeTab === tab.id ? 'bg-white/20' : 'bg-[var(--color-neutral-200)] text-[var(--color-text-secondary)]'}`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 space-y-3">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex-1 min-w-[240px]">
              <SearchInput value={search} onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }} placeholder="Search by order #, customer name or email..." />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }} className="h-10 px-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] cursor-pointer focus:border-[var(--color-primary)] focus:outline-none">
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <select value={paymentFilter} onChange={(e) => { setPaymentFilter(e.target.value); setCurrentPage(1); }} className="h-10 px-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] cursor-pointer focus:border-[var(--color-primary)] focus:outline-none">
                <option value="">All Payments</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="refunded">Refunded</option>
                <option value="failed">Failed</option>
              </select>
              <input type="date" value={dateFrom} onChange={(e) => { setDateFrom(e.target.value); setCurrentPage(1); }} className="h-10 px-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] cursor-pointer focus:border-[var(--color-primary)] focus:outline-none" />
              <span className="text-[var(--color-text-muted)]">—</span>
              <input type="date" value={dateTo} onChange={(e) => { setDateTo(e.target.value); setCurrentPage(1); }} className="h-10 px-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] cursor-pointer focus:border-[var(--color-primary)] focus:outline-none" />
              {activeFilters.length > 0 && <Button variant="ghost" size="sm" onClick={clearFilters}>Clear</Button>}
            </div>
          </div>

          {activeFilters.length > 0 && (
            <FilterBar filters={activeFilters} onRemove={(id) => { if (id === 'status') setStatusFilter(''); if (id === 'payment') setPaymentFilter(''); if (id === 'dateFrom') setDateFrom(''); if (id === 'dateTo') setDateTo(''); }} onClearAll={clearFilters} />
          )}

          {selectedIds.size > 0 && (
            <div className="flex items-center gap-3 p-3 bg-[var(--color-primary)]/5 rounded-[var(--radius-lg)] border border-[var(--color-primary-border)]">
              <span className="text-sm font-medium text-[var(--color-primary)]">{selectedIds.size} order{selectedIds.size > 1 ? 's' : ''} selected</span>
              <div className="flex items-center gap-2 ml-auto">
                <Button variant="outline" size="sm" onClick={() => handleBulkStatusUpdate('processing')}>
                  Mark Processing
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleBulkStatusUpdate('shipped')}>
                  Mark Shipped
                </Button>
                <Button variant="outline" size="sm" icon={<Download className="w-4 h-4" />} onClick={handleExport}>
                  Export
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setSelectedIds(new Set())}>
                  Deselect
                </Button>
              </div>
            </div>
          )}
        </div>
      </Card>

      <div className="flex items-center justify-between mt-4 mb-3">
        <p className="text-sm text-[var(--color-text-muted)]">
          Showing {Math.min((currentPage - 1) * PAGE_SIZE + 1, filteredOrders.length)}–{Math.min(currentPage * PAGE_SIZE, filteredOrders.length)} of {filteredOrders.length} orders
        </p>
        <Button variant="outline" size="sm" icon={<Download className="w-4 h-4" />} onClick={handleExport}>
          Export
        </Button>
      </div>

      <Card padding="none">
        <Table
          columns={columns}
          data={paginatedOrders}
          keyExtractor={(o) => o.id}
          selectedKeys={selectedIds}
          onSelect={handleSelect}
          selectAll={selectedIds.size === paginatedOrders.length && paginatedOrders.length > 0}
          onSelectAll={handleSelectAll}
          sortKey={sortKey}
          sortDirection={sortDir}
          onSort={handleSort}
          emptyMessage="No orders match your filters"
        />
      </Card>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm text-[var(--color-text-muted)]">
          Page {currentPage} of {Math.max(1, Math.ceil(filteredOrders.length / PAGE_SIZE))}
        </p>
        <Pagination current={currentPage} total={filteredOrders.length} pageSize={PAGE_SIZE} onChange={setCurrentPage} />
      </div>

      {/* New Order Modal */}
      <Modal
        open={showNewOrderModal}
        onClose={() => setShowNewOrderModal(false)}
        title="Create New Order"
        description="Manually create an order for a customer"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowNewOrderModal(false)}>Cancel</Button>
            <Button onClick={handleNewOrder}>Create Order</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Customer Name" placeholder="Full name" />
            <Input label="Customer Email" type="email" placeholder="email@example.com" />
          </div>
          <Input label="Shipping Address" placeholder="Full street address" />
          <div className="grid grid-cols-3 gap-4">
            <Input label="City" placeholder="City" />
            <Input label="State" placeholder="State" />
            <Input label="ZIP Code" placeholder="12345" />
          </div>
          <Input label="Order Notes" placeholder="Special instructions or notes..." />
          <div className="p-3 bg-[var(--color-neutral-50)] rounded-[var(--radius-lg)] border border-[var(--color-border)]">
            <p className="text-xs font-medium text-[var(--color-text-muted)] mb-2">Note: Product selection will be available in the next step after creating this order draft.</p>
          </div>
        </div>
      </Modal>

      {/* Update Status Modal */}
      <Modal
        open={showStatusModal}
        onClose={() => { setShowStatusModal(false); setStatusUpdateId(null); }}
        title="Update Order Status"
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => { setShowStatusModal(false); setStatusUpdateId(null); }}>Cancel</Button>
            <Button onClick={() => {
              if (statusUpdateId) handleSingleStatusUpdate(statusUpdateId, newStatus);
              setShowStatusModal(false); setStatusUpdateId(null);
            }}>Update Status</Button>
          </>
        }
      >
        <div className="space-y-3">
          <Select label="New Status" value={newStatus} onChange={(e) => setNewStatus(e.target.value as Order['status'])}>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </Select>
        </div>
      </Modal>
    </div>
  );
}
