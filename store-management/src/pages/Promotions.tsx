import { useState } from 'react';
import {
  Plus,
  Tag,
  Percent,
  Truck,
  Copy,
  Edit,
  Trash2,
  TrendingUp,
  MousePointer,
  CheckCircle,
  X,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { ProgressBar } from '../components/ui/Toggle';
import { Table } from '../components/ui/Table';
import { Dropdown } from '../components/ui/Dropdown';
import { PageHeader } from '../components/ui/FilterBar';
import { exportToCSV } from '../utils/export';
import { coupons as initialCoupons, promotions as bannerPromos, type Coupon } from '../data/coupons';

function CouponTypeIcon({ type }: { type: Coupon['type'] }) {
  if (type === 'percent') return <Percent className="w-4 h-4" />;
  if (type === 'free_shipping') return <Truck className="w-4 h-4" />;
  return <Tag className="w-4 h-4" />;
}

function CouponValue({ coupon }: { coupon: Coupon }) {
  if (coupon.type === 'percent') return <span>{coupon.value}% off</span>;
  if (coupon.type === 'free_shipping') return <span>Free shipping</span>;
  return <span>${coupon.value} off</span>;
}

export default function Promotions() {
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons);
  const [activeTab, setActiveTab] = useState<'coupons' | 'banners'>('coupons');
  const [couponStatus, setCouponStatus] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [couponToDelete, setCouponToDelete] = useState<Coupon | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [formName, setFormName] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formCode, setFormCode] = useState('');
  const [formType, setFormType] = useState<Coupon['type']>('percent');
  const [formValue, setFormValue] = useState('');
  const [formMinOrder, setFormMinOrder] = useState('');
  const [formMaxDiscount, setFormMaxDiscount] = useState('');
  const [formUsageLimit, setFormUsageLimit] = useState('');
  const [formStartDate, setFormStartDate] = useState('');
  const [formEndDate, setFormEndDate] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const resetForm = () => {
    setFormName(''); setFormDesc(''); setFormCode(''); setFormType('percent'); setFormValue('');
    setFormMinOrder(''); setFormMaxDiscount(''); setFormUsageLimit('');
    setFormStartDate(''); setFormEndDate('');
  };

  const handleCreateCoupon = () => {
    const code = formCode || `PROMO${Date.now().toString().slice(-6)}`;
    const newCoupon: Coupon = {
      id: `cp-${Date.now()}`,
      code,
      name: formName || code,
      description: formDesc,
      type: formType,
      value: Number(formValue) || 0,
      minOrderAmount: formMinOrder ? Number(formMinOrder) : undefined,
      maxDiscount: formMaxDiscount ? Number(formMaxDiscount) : undefined,
      usageLimit: formUsageLimit ? Number(formUsageLimit) : undefined,
      usedCount: 0,
      startDate: formStartDate ? `${formStartDate}T00:00:00Z` : new Date().toISOString(),
      endDate: formEndDate ? `${formEndDate}T23:59:59Z` : new Date(Date.now() + 30 * 86400000).toISOString(),
      status: 'active',
      applicableTo: 'all',
      createdAt: new Date().toISOString(),
    };
    setCoupons([newCoupon, ...coupons]);
    setShowCreateModal(false);
    resetForm();
    showToast(`Coupon "${code}" created`);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code).then(() => showToast(`Copied "${code}" to clipboard`));
  };

  const handleDeleteCoupon = () => {
    if (!couponToDelete) return;
    setCoupons(coupons.filter((c) => c.id !== couponToDelete.id));
    setShowDeleteConfirm(false);
    setCouponToDelete(null);
    showToast('Coupon deleted');
  };

  const handleTogglePause = (coupon: Coupon) => {
    setCoupons(coupons.map((c) =>
      c.id === coupon.id
        ? { ...c, status: (c.status === 'active' ? 'paused' : 'active') as Coupon['status'] }
        : c
    ));
    showToast(`Coupon ${coupon.status === 'active' ? 'paused' : 'reactivated'}`);
  };

  const handleExportCoupons = () => {
    const rows = filteredCoupons.map((c) => ({
      code: c.code,
      name: c.name,
      type: c.type,
      value: c.value,
      usedCount: c.usedCount,
      usageLimit: c.usageLimit ?? 'Unlimited',
      status: c.status,
      startDate: new Date(c.startDate).toLocaleDateString(),
      endDate: new Date(c.endDate).toLocaleDateString(),
    }));
    exportToCSV(rows, [
      { key: 'code' as keyof typeof rows[0], header: 'Code' },
      { key: 'name' as keyof typeof rows[0], header: 'Name' },
      { key: 'type' as keyof typeof rows[0], header: 'Type' },
      { key: 'value' as keyof typeof rows[0], header: 'Value' },
      { key: 'usedCount' as keyof typeof rows[0], header: 'Used' },
      { key: 'usageLimit' as keyof typeof rows[0], header: 'Limit' },
      { key: 'status' as keyof typeof rows[0], header: 'Status' },
      { key: 'startDate' as keyof typeof rows[0], header: 'Start' },
      { key: 'endDate' as keyof typeof rows[0], header: 'End' },
    ], 'coupons');
    showToast('Coupons exported as CSV');
  };

  const filteredCoupons = couponStatus === 'all'
    ? coupons
    : coupons.filter((c) => c.status === couponStatus);

  const couponColumns = [
    {
      key: 'code',
      header: 'Code',
      render: (c: Coupon) => (
        <div>
          <div className="flex items-center gap-2">
            <code className="text-sm font-semibold text-[var(--color-primary)] bg-[var(--color-primary-soft)] px-2 py-0.5 rounded">
              {c.code}
            </code>
            <button
              onClick={() => handleCopyCode(c.code)}
              className="p-1 rounded text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-neutral-100)] transition-colors cursor-pointer"
              title="Copy code"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-xs text-[var(--color-text-muted)] mt-1">{c.name}</p>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      render: (c: Coupon) => (
        <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
          <CouponTypeIcon type={c.type} />
          <CouponValue coupon={c} />
        </div>
      ),
    },
    {
      key: 'usage',
      header: 'Usage',
      render: (c: Coupon) => (
        <div>
          <p className="text-sm font-medium text-[var(--color-text)]">
            {c.usedCount}{c.usageLimit != null ? ` / ${c.usageLimit}` : ''}
          </p>
          {c.usageLimit != null && (
            <ProgressBar
              value={c.usedCount}
              max={c.usageLimit}
              size="sm"
              color={c.usedCount >= c.usageLimit ? 'danger' : 'primary'}
              className="mt-1 w-24"
            />
          )}
        </div>
      ),
    },
    {
      key: 'dates',
      header: 'Valid Period',
      render: (c: Coupon) => (
        <span className="text-sm text-[var(--color-text-secondary)]">
          {new Date(c.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} —{' '}
          {new Date(c.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </span>
      ),
    },
    {
      key: 'conditions',
      header: 'Conditions',
      render: (c: Coupon) => (
        <span className="text-xs text-[var(--color-text-muted)]">
          {c.minOrderAmount && <span>Min. ${c.minOrderAmount}</span>}
          {c.maxDiscount && <span className="ml-1">Max $${c.maxDiscount}</span>}
          {!c.minOrderAmount && !c.maxDiscount && <span>No restrictions</span>}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (c: Coupon) => (
        <Badge variant={c.status as 'active' | 'scheduled' | 'expired' | 'paused'} size="sm" dot>
          {c.status.charAt(0).toUpperCase() + c.status.slice(1)}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: '',
      width: '48px',
      align: 'right' as const,
      render: (c: Coupon) => {
        const isActive = c.status === 'active';
        return (
          <Dropdown
            align="right"
            items={[
              { id: 'edit', label: 'Edit Coupon', icon: <Edit className="w-4 h-4" />, onClick: () => setEditingCoupon(c) },
              { id: 'copy', label: 'Copy Code', icon: <Copy className="w-4 h-4" />, onClick: () => handleCopyCode(c.code) },
              { id: 'div1', label: '', divider: true },
              { id: 'toggle', label: isActive ? 'Pause' : 'Activate', icon: isActive ? <X className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />, onClick: () => handleTogglePause(c) },
              { id: 'delete', label: 'Delete', icon: <Trash2 className="w-4 h-4" />, onClick: () => { setCouponToDelete(c); setShowDeleteConfirm(true); }, danger: true },
            ]}
          />
        );
      },
    },
  ];

  return (
    <div className="max-w-[1400px] mx-auto">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-[100] bg-[var(--color-neutral-900)] text-white px-4 py-3 rounded-[var(--radius-lg)] shadow-lg text-sm font-medium animate-in slide-in-from-bottom-2 duration-200">
          {toast}
        </div>
      )}

      <PageHeader
        title="Promotions"
        description="Manage coupons, discounts, and marketing campaigns"
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleExportCoupons}>
              Export CSV
            </Button>
            <Button icon={<Plus className="w-4 h-4" />} onClick={() => setShowCreateModal(true)}>
              Create Coupon
            </Button>
          </div>
        }
      />

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {[
          { label: 'Active Coupons', value: coupons.filter(c => c.status === 'active').length, icon: <Tag className="w-5 h-5" />, color: 'text-[var(--color-primary)]' },
          { label: 'Total Redeemed', value: coupons.reduce((s, c) => s + c.usedCount, 0), icon: <CheckCircle className="w-5 h-5" />, color: 'text-[var(--color-success)]' },
          { label: 'Active Banners', value: bannerPromos.filter(p => p.status === 'active').length, icon: <TrendingUp className="w-5 h-5" />, color: 'text-[var(--color-info)]' },
          { label: 'Total Impressions', value: bannerPromos.reduce((s, p) => s + p.impressions, 0).toLocaleString(), icon: <MousePointer className="w-5 h-5" />, color: 'text-[var(--color-warning)]' },
        ].map(({ label, value, icon, color }) => (
          <Card key={label} padding="sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[var(--color-text-muted)]">{label}</p>
                <p className="text-xl font-bold text-[var(--color-text)] mt-1">{value}</p>
              </div>
              <div className={`w-10 h-10 rounded-full bg-[var(--color-neutral-100)] flex items-center justify-center ${color}`}>
                {icon}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 mt-6 p-1 bg-[var(--color-neutral-100)] rounded-[var(--radius)] w-fit">
        {[
          { id: 'coupons' as const, label: 'Coupons', count: coupons.length },
          { id: 'banners' as const, label: 'Banner Promotions', count: bannerPromos.length },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-[6px] text-sm font-medium transition-all duration-150 cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[var(--color-surface)] text-[var(--color-text)] shadow-sm'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
            }`}
          >
            {tab.label}
            <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${
              activeTab === tab.id ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' : 'bg-[var(--color-neutral-300)] text-[var(--color-text-secondary)]'
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {activeTab === 'coupons' && (
        <>
          <div className="flex items-center gap-2 mt-4 flex-wrap">
            {(['all', 'active', 'scheduled', 'expired', 'paused'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setCouponStatus(s)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  couponStatus === s
                    ? 'bg-[var(--color-primary)] text-white'
                    : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-neutral-100)]'
                }`}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>

          <Card padding="none" className="mt-4">
            <Table
              columns={couponColumns}
              data={filteredCoupons}
              keyExtractor={(c) => c.id}
              emptyMessage="No coupons found"
            />
          </Card>
        </>
      )}

      {activeTab === 'banners' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {bannerPromos.map((promo) => (
            <Card key={promo.id} hover padding="none">
              <div className="h-28 bg-gradient-to-r from-[var(--color-primary)] to-blue-700 rounded-t-[var(--radius-lg)] flex items-center justify-center">
                <div className="text-center px-6">
                  <p className="text-white text-sm font-semibold">{promo.message}</p>
                  <Button variant="outline" size="sm" className="mt-3 border-white text-white hover:bg-white/10">
                    {promo.cta}
                  </Button>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-sm text-[var(--color-text)]">{promo.name}</h3>
                    <Badge variant={promo.status === 'active' ? 'success' : promo.status === 'scheduled' ? 'info' : 'neutral'} size="sm" dot className="mt-1">
                      {promo.status.charAt(0).toUpperCase() + promo.status.slice(1)}
                    </Badge>
                  </div>
                  <Badge variant="neutral" size="sm">{promo.type}</Badge>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  {[
                    { label: 'Impressions', value: promo.impressions.toLocaleString() },
                    { label: 'Clicks', value: promo.clicks.toLocaleString() },
                    { label: 'CTR', value: `${((promo.clicks / promo.impressions) * 100).toFixed(1)}%` },
                    { label: 'End Date', value: new Date(promo.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p className="text-xs text-[var(--color-text-muted)]">{label}</p>
                      <p className="text-sm font-semibold text-[var(--color-text)]">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Create Coupon Modal */}
      <Modal
        open={showCreateModal}
        onClose={() => { setShowCreateModal(false); resetForm(); }}
        title="Create Coupon"
        description="Set up a new promotional coupon"
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={() => { setShowCreateModal(false); resetForm(); }}>Cancel</Button>
            <Button onClick={handleCreateCoupon}>Create Coupon</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input label="Coupon Name" placeholder="e.g. Summer Sale 20% Off" value={formName} onChange={(e) => setFormName(e.target.value)} />
          <Input label="Description" placeholder="e.g. 20% off for first-time buyers" value={formDesc} onChange={(e) => setFormDesc(e.target.value)} />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Coupon Code" placeholder="e.g. SUMMER20" value={formCode} onChange={(e) => setFormCode(e.target.value)} hint="Leave blank to auto-generate" />
            <Select label="Discount Type" value={formType} onChange={(e) => setFormType(e.target.value as Coupon['type'])}>
              <option value="percent">Percentage Off</option>
              <option value="fixed">Fixed Amount ($)</option>
              <option value="free_shipping">Free Shipping</option>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Discount Value" type="number" placeholder="e.g. 20" value={formValue} onChange={(e) => setFormValue(e.target.value)} />
            <Input label="Max Discount ($)" type="number" placeholder="Optional" value={formMaxDiscount} onChange={(e) => setFormMaxDiscount(e.target.value)} hint="For percentage discounts" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Min. Order Amount ($)" type="number" placeholder="e.g. 50" value={formMinOrder} onChange={(e) => setFormMinOrder(e.target.value)} />
            <Input label="Usage Limit" type="number" placeholder="Unlimited" value={formUsageLimit} onChange={(e) => setFormUsageLimit(e.target.value)} hint="Leave blank for unlimited" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Start Date" type="date" value={formStartDate} onChange={(e) => setFormStartDate(e.target.value)} />
            <Input label="End Date" type="date" value={formEndDate} onChange={(e) => setFormEndDate(e.target.value)} />
          </div>
        </div>
      </Modal>

      {/* Edit Coupon Modal */}
      <Modal
        open={editingCoupon !== null}
        onClose={() => setEditingCoupon(null)}
        title="Edit Coupon"
        description={editingCoupon?.code}
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={() => setEditingCoupon(null)}>Cancel</Button>
            <Button onClick={() => {
              if (!editingCoupon) return;
              setCoupons(coupons.map((c) => c.id === editingCoupon.id ? editingCoupon : c));
              setEditingCoupon(null);
              showToast('Coupon updated');
            }}>Save Changes</Button>
          </>
        }
      >
        {editingCoupon && (
          <div className="space-y-4">
            <Input label="Name" value={editingCoupon.name} onChange={(e) => setEditingCoupon({ ...editingCoupon, name: e.target.value })} />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Code" value={editingCoupon.code} onChange={(e) => setEditingCoupon({ ...editingCoupon, code: e.target.value })} />
              <Select label="Status" value={editingCoupon.status} onChange={(e) => setEditingCoupon({ ...editingCoupon, status: e.target.value as Coupon['status'] })}>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="scheduled">Scheduled</option>
                <option value="expired">Expired</option>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Select label="Type" value={editingCoupon.type} onChange={(e) => setEditingCoupon({ ...editingCoupon, type: e.target.value as Coupon['type'] })}>
                <option value="percent">Percentage Off</option>
                <option value="fixed">Fixed Amount</option>
                <option value="free_shipping">Free Shipping</option>
              </Select>
              <Input label="Value" type="number" value={String(editingCoupon.value)} onChange={(e) => setEditingCoupon({ ...editingCoupon, value: Number(e.target.value) })} />
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation */}
      <Modal
        open={showDeleteConfirm}
        onClose={() => { setShowDeleteConfirm(false); setCouponToDelete(null); }}
        title="Delete Coupon"
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => { setShowDeleteConfirm(false); setCouponToDelete(null); }}>Cancel</Button>
            <Button variant="danger" onClick={handleDeleteCoupon}>Delete</Button>
          </>
        }
      >
        <p className="text-sm text-[var(--color-text-secondary)]">
          Are you sure you want to delete coupon <strong className="text-[var(--color-text)]">{couponToDelete?.code}</strong>? This action cannot be undone.
        </p>
      </Modal>
    </div>
  );
}
