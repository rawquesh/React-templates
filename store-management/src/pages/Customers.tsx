import { useState, useMemo } from 'react';
import {
  Plus,
  Mail,
  Phone,
  MapPin,
  Star,
  Eye,
  Edit,
  Download,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Avatar } from '../components/ui/Avatar';
import { Pagination } from '../components/ui/Pagination';
import { SearchInput, Input } from '../components/ui/Input';
import { Table } from '../components/ui/Table';
import { Dropdown } from '../components/ui/Dropdown';
import { PageHeader } from '../components/ui/FilterBar';
import { Modal } from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';
import { customers, customerStats, type Customer } from '../data/customers';
import { exportToCSV } from '../utils/export';

const PAGE_SIZE = 15;

const loyaltyColors: Record<string, string> = {
  bronze: 'text-amber-600 bg-amber-50',
  silver: 'text-slate-600 bg-slate-100',
  gold: 'text-amber-600 bg-amber-50',
  platinum: 'text-violet-600 bg-violet-50',
};

export default function Customers() {
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [tier, setTier] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const handleExport = () => {
    const rows = filteredCustomers.map((c) => ({
      name: c.name,
      email: c.email,
      phone: c.phone ?? '',
      city: c.address.city,
      state: c.address.state,
      orders: c.orderCount,
      totalSpend: c.totalSpend,
      avgOrder: c.averageOrderValue,
      tier: c.loyaltyTier,
      status: c.status,
    }));
    exportToCSV(rows, [
      { key: 'name' as keyof typeof rows[0], header: 'Name' },
      { key: 'email' as keyof typeof rows[0], header: 'Email' },
      { key: 'phone' as keyof typeof rows[0], header: 'Phone' },
      { key: 'city' as keyof typeof rows[0], header: 'City' },
      { key: 'state' as keyof typeof rows[0], header: 'State' },
      { key: 'orders' as keyof typeof rows[0], header: 'Orders' },
      { key: 'totalSpend' as keyof typeof rows[0], header: 'Total Spend' },
      { key: 'avgOrder' as keyof typeof rows[0], header: 'Avg. Order' },
      { key: 'tier' as keyof typeof rows[0], header: 'Loyalty Tier' },
      { key: 'status' as keyof typeof rows[0], header: 'Status' },
    ], 'customers');
    toast('Customer list exported as CSV');
  };

  const handleAddCustomer = () => {
    toast('Customer added successfully', 'info');
    setShowAddModal(false);
  };

  const filteredCustomers = useMemo(() => {
    let result = [...customers];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q));
    }
    if (status) result = result.filter((c) => c.status === status);
    if (tier) result = result.filter((c) => c.loyaltyTier === tier);
    return result;
  }, [search, status, tier]);

  const paginatedCustomers = filteredCustomers.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const columns = [
    {
      key: 'customer',
      header: 'Customer',
      width: '280px',
      render: (c: Customer) => (
        <div className="flex items-center gap-3">
          <Avatar src={c.avatar} name={c.name} size="md" />
          <div className="min-w-0">
            <p className="font-medium text-sm text-[var(--color-text)]">{c.name}</p>
            <p className="text-xs text-[var(--color-text-muted)]">{c.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'location',
      header: 'Location',
      render: (c: Customer) => (
        <span className="text-sm text-[var(--color-text-secondary)]">{c.address.city}, {c.address.state}</span>
      ),
    },
    {
      key: 'orders',
      header: 'Orders',
      align: 'center' as const,
      render: (c: Customer) => <span className="text-sm font-medium text-[var(--color-text)]">{c.orderCount}</span>,
    },
    {
      key: 'totalSpend',
      header: 'Total Spend',
      align: 'right' as const,
      render: (c: Customer) => (
        <span className="text-sm font-semibold text-[var(--color-text)]">${c.totalSpend.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
      ),
    },
    {
      key: 'avgOrder',
      header: 'Avg. Order',
      align: 'right' as const,
      render: (c: Customer) => <span className="text-sm text-[var(--color-text-secondary)]">${c.averageOrderValue.toFixed(2)}</span>,
    },
    {
      key: 'lastOrder',
      header: 'Last Order',
      render: (c: Customer) => (
        <span className="text-sm text-[var(--color-text-muted)]">
          {new Date(c.lastOrderDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </span>
      ),
    },
    {
      key: 'tier',
      header: 'Tier',
      render: (c: Customer) => (
        <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${loyaltyColors[c.loyaltyTier]}`}>
          <Star className="w-3 h-3 fill-current" />
          {c.loyaltyTier.charAt(0).toUpperCase() + c.loyaltyTier.slice(1)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (c: Customer) => (
        <Badge variant={c.status === 'active' ? 'success' : c.status === 'new' ? 'info' : 'neutral'} size="sm" dot>
          {c.status.charAt(0).toUpperCase() + c.status.slice(1)}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: '',
      width: '48px',
      align: 'right' as const,
      render: (c: Customer) => (
        <Dropdown
          align="right"
          items={[
            { id: 'view', label: 'View Details', icon: <Eye className="w-4 h-4" />, onClick: () => setSelectedCustomer(c) },
            { id: 'email', label: 'Send Email', icon: <Mail className="w-4 h-4" />, onClick: () => { if (selectedCustomer) toast(`Opening email client for ${selectedCustomer.email}...`, 'info'); } },
            { id: 'div', label: '', divider: true },
            { id: 'edit', label: 'Edit Customer', icon: <Edit className="w-4 h-4" />, onClick: () => { toast('Customer editor opening...', 'info'); } },
          ]}
        />
      ),
    },
  ];

  return (
    <div className="max-w-[1400px] mx-auto">
      <PageHeader
        title="Customers"
        description={`${customerStats.total} total customers`}
        actions={
          <div className="flex items-center gap-3">
            <Button variant="outline" icon={<Download className="w-4 h-4" />} onClick={handleExport}>
              Export
            </Button>
            <Button icon={<Plus className="w-4 h-4" />} onClick={() => setShowAddModal(true)}>
              Add Customer
            </Button>
          </div>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {[
          { label: 'Total Customers', value: customerStats.total },
          { label: 'Active', value: customerStats.active, color: 'text-[var(--color-success)]' },
          { label: 'New (30d)', value: customerStats.new, color: 'text-[var(--color-info)]' },
          { label: 'Total Revenue', value: `$${customerStats.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 0 })}`, color: 'text-[var(--color-primary)]' },
        ].map(({ label, value, color }) => (
          <Card key={label} padding="sm">
            <p className="text-xs font-medium text-[var(--color-text-muted)]">{label}</p>
            <p className={`text-xl font-bold mt-1 ${color || 'text-[var(--color-text)]'}`}>{value}</p>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card className="mt-6" padding="sm">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <SearchInput
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              placeholder="Search by name or email..."
            />
          </div>
          <select
            value={status}
            onChange={(e) => { setStatus(e.target.value); setCurrentPage(1); }}
            className="h-10 px-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] cursor-pointer focus:border-[var(--color-primary)] focus:outline-none"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="new">New</option>
          </select>
          <select
            value={tier}
            onChange={(e) => { setTier(e.target.value); setCurrentPage(1); }}
            className="h-10 px-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] cursor-pointer focus:border-[var(--color-primary)] focus:outline-none"
          >
            <option value="">All Tiers</option>
            <option value="bronze">Bronze</option>
            <option value="silver">Silver</option>
            <option value="gold">Gold</option>
            <option value="platinum">Platinum</option>
          </select>
          {(search || status || tier) && (
            <Button variant="ghost" size="sm" onClick={() => { setSearch(''); setStatus(''); setTier(''); setCurrentPage(1); }}>
              Clear
            </Button>
          )}
        </div>
      </Card>

      <div className="mt-4">
        <p className="text-sm text-[var(--color-text-muted)] mb-3">
          {filteredCustomers.length} customer{filteredCustomers.length !== 1 ? 's' : ''}
        </p>
        <Card padding="none">
          <Table
            columns={columns}
            data={paginatedCustomers}
            keyExtractor={(c) => c.id}
            onRowClick={(c) => setSelectedCustomer(c)}
            emptyMessage="No customers match your filters"
          />
        </Card>
      </div>

      <div className="mt-4">
        <Pagination
          current={currentPage}
          total={filteredCustomers.length}
          pageSize={PAGE_SIZE}
          onChange={setCurrentPage}
        />
      </div>

      {/* Customer Detail Drawer */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSelectedCustomer(null)} />
          <div className="relative ml-auto bg-[var(--color-surface)] h-full shadow-xl flex flex-col w-full max-w-md">
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[var(--color-border)]">
              <div className="flex items-center gap-3">
                <Avatar src={selectedCustomer.avatar} name={selectedCustomer.name} size="lg" />
                <div>
                  <h2 className="font-semibold text-[var(--color-text)]">{selectedCustomer.name}</h2>
                  <Badge variant={selectedCustomer.status === 'active' ? 'success' : selectedCustomer.status === 'new' ? 'info' : 'neutral'} size="sm" dot className="mt-1">
                    {selectedCustomer.status.charAt(0).toUpperCase() + selectedCustomer.status.slice(1)}
                  </Badge>
                </div>
              </div>
              <button onClick={() => setSelectedCustomer(null)} className="p-1.5 rounded-[var(--radius)] text-[var(--color-text-muted)] hover:bg-[var(--color-neutral-100)] transition-colors cursor-pointer">
                ×
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              <div>
                <h3 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-3">Contact</h3>
                <div className="space-y-2">
                  <a href={`mailto:${selectedCustomer.email}`} className="flex items-center gap-2 text-sm text-[var(--color-primary)] hover:underline">
                    <Mail className="w-4 h-4" /> {selectedCustomer.email}
                  </a>
                  {selectedCustomer.phone && (
                    <a href={`tel:${selectedCustomer.phone}`} className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                      <Phone className="w-4 h-4" /> {selectedCustomer.phone}
                    </a>
                  )}
                  <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                    <MapPin className="w-4 h-4" /> {selectedCustomer.address.city}, {selectedCustomer.address.state}, {selectedCustomer.address.country}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-3">Spending</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Total Spend', value: `$${selectedCustomer.totalSpend.toLocaleString('en-US', { minimumFractionDigits: 2 })}` },
                    { label: 'Orders', value: selectedCustomer.orderCount },
                    { label: 'Avg. Order', value: `$${selectedCustomer.averageOrderValue.toFixed(2)}` },
                    { label: 'Member Since', value: new Date(selectedCustomer.firstOrderDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) },
                  ].map(({ label, value }) => (
                    <div key={label} className="p-3 bg-[var(--color-neutral-50)] rounded-[var(--radius-lg)]">
                      <p className="text-xs text-[var(--color-text-muted)]">{label}</p>
                      <p className="text-sm font-semibold text-[var(--color-text)] mt-1">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-3">Loyalty</h3>
                <div className="flex items-center gap-3">
                  <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-semibold ${loyaltyColors[selectedCustomer.loyaltyTier]}`}>
                    <Star className="w-4 h-4 fill-current" />
                    {selectedCustomer.loyaltyTier.charAt(0).toUpperCase() + selectedCustomer.loyaltyTier.slice(1)} Member
                  </span>
                </div>
              </div>

              {selectedCustomer.tags.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-3">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCustomer.tags.map((tag) => (
                      <Badge key={tag} variant="neutral" size="sm">{tag}</Badge>
                    ))}
                  </div>
                </div>
              )}

              {selectedCustomer.notes && (
                <div>
                  <h3 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-3">Notes</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] bg-[var(--color-neutral-50)] p-3 rounded-[var(--radius-lg)]">{selectedCustomer.notes}</p>
                </div>
              )}
            </div>
            <div className="px-6 py-4 border-t border-[var(--color-border)] bg-[var(--color-neutral-50)] flex gap-2">
              <Button variant="outline" size="sm" className="flex-1" icon={<Mail className="w-4 h-4" />} onClick={() => { if (selectedCustomer) toast(`Opening email client for ${selectedCustomer.email}...`, 'info'); }}>
                Email
              </Button>
              <Button size="sm" className="flex-1" icon={<Edit className="w-4 h-4" />} onClick={() => toast('Customer editor opening...', 'info')}>
                Edit
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Add Customer Modal */}
      <Modal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Customer"
        description="Create a new customer profile"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button onClick={handleAddCustomer}>Add Customer</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Full Name" placeholder="e.g. Jordan Smith" />
            <Input label="Email Address" type="email" placeholder="email@example.com" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Phone Number" type="tel" placeholder="+1 (555) 000-0000" />
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Loyalty Tier</label>
              <select className="w-full h-10 px-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] cursor-pointer focus:border-[var(--color-primary)] focus:outline-none">
                <option value="bronze">Bronze</option>
                <option value="silver">Silver</option>
                <option value="gold">Gold</option>
                <option value="platinum">Platinum</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <Input label="City" placeholder="City" />
            <Input label="State" placeholder="State" />
            <Input label="Country" placeholder="Country" />
          </div>
          <Input label="Customer Notes" placeholder="Internal notes about this customer..." />
        </div>
      </Modal>
    </div>
  );
}
