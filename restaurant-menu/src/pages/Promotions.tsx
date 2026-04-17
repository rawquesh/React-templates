import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus, Tag, Gift, Percent, Calendar, Edit2, Eye, Copy, Zap
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { Select } from '../components/ui/Select';
import { promotions } from '../data/mockData';
import { formatCurrency } from '../lib/utils';

export function Promotions() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredPromos = promotions.filter((p) =>
    statusFilter === 'all' || p.status === statusFilter
  );

  const stats = [
    { label: 'Active', value: promotions.filter((p) => p.status === 'active').length, color: 'var(--color-success)' },
    { label: 'Scheduled', value: promotions.filter((p) => p.status === 'scheduled').length, color: 'var(--color-info)' },
    { label: 'Expired', value: promotions.filter((p) => p.status === 'expired').length, color: 'var(--color-text-muted)' },
    { label: 'Total Uses', value: promotions.reduce((a, p) => a + p.usageCount, 0).toString(), color: 'var(--color-primary)' },
  ];

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>Promotions & Coupons</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>Manage deals, discounts, and promotional campaigns</p>
        </div>
        <Button onClick={() => setShowAddModal(true)} leftIcon={<Plus size={14} />}>Create Promotion</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface border border-default rounded-2xl p-4 shadow-sm"
          >
            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{s.label}</p>
            <p className="text-2xl font-bold mt-1" style={{ color: 'var(--color-text-primary)' }}>{s.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2">
        {['all', 'active', 'scheduled', 'expired'].map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className="px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all cursor-pointer"
            style={
              statusFilter === s
                ? { backgroundColor: 'var(--color-primary)', color: 'var(--color-text-inverse)' }
                : { backgroundColor: 'var(--color-bg-glass)', border: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }
            }
          >
            {s}
          </button>
        ))}
      </div>

      {/* Promos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPromos.map((promo, i) => {
          const gradientColors: Record<string, string> = {
            active: 'linear-gradient(135deg, var(--color-primary), #60a5fa)',
            scheduled: 'linear-gradient(135deg, var(--color-info), #06b6d4)',
            expired: 'linear-gradient(135deg, var(--color-text-muted), #94a3b8)',
          };
          return (
            <motion.div
              key={promo.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-surface border border-default rounded-2xl overflow-hidden shadow-sm"
              style={{ opacity: promo.status === 'expired' ? 0.6 : 1 }}
            >
              {/* Header Banner */}
              <div style={{ background: gradientColors[promo.status] || gradientColors['active'] }}>
                <div className="h-24 relative">
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-4 left-4 text-5xl">{promo.type === 'percentage' ? '%' : promo.type === 'bogo' ? '2+1' : '$'}</div>
                  </div>
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.2)' }}>
                        {promo.type === 'percentage' ? <Percent size={14} /> : promo.type === 'fixed' ? <Tag size={14} /> : promo.type === 'bogo' ? <Zap size={14} /> : <Gift size={14} />}
                      </div>
                      <span className="text-white font-bold text-sm">{promo.name}</span>
                    </div>
                    <Badge
                      variant={promo.status === 'active' ? 'success' : promo.status === 'scheduled' ? 'info' : 'muted'}
                      dot
                    >
                      {promo.status}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>{promo.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 rounded-md text-xs font-bold font-mono bg-glass border border-default" style={{ color: 'var(--color-primary)' }}>
                      {promo.code}
                    </span>
                    <button className="w-6 h-6 flex items-center justify-center rounded cursor-pointer" style={{ color: 'var(--color-text-muted)' }}>
                      <Copy size={11} />
                    </button>
                  </div>
                  <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {promo.value > 0 && promo.type !== 'bogo' && promo.type !== 'free_item'
                      ? `${promo.type === 'percentage' ? `${promo.value}% off` : `$${promo.value} off`}`
                      : promo.type === 'bogo' ? 'Buy 2 Get 1' : 'Free Item'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="text-center p-2 rounded-lg bg-glass">
                    <p className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>Uses</p>
                    <p className="text-sm font-bold" style={{ color: 'var(--color-text-primary)' }}>{promo.usageCount}</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-glass">
                    <p className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>Discount Given</p>
                    <p className="text-sm font-bold" style={{ color: 'var(--color-text-primary)' }}>{formatCurrency(promo.totalDiscount)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
                  <Calendar size={10} />
                  <span>Valid: {promo.startDate} – {promo.endDate}</span>
                </div>

                <div className="flex items-center gap-2 pt-1 border-t border-default">
                  <Button variant="ghost" size="xs" leftIcon={<Edit2 size={11} />}>Edit</Button>
                  <Button variant="ghost" size="xs" leftIcon={<Eye size={11} />}>Preview</Button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Add Promo Modal */}
      <Modal
        open={showAddModal}
        onOpenChange={setShowAddModal}
        title="Create Promotion"
        description="Set up a new promotional campaign"
        size="lg"
      >
        <div className="space-y-4 mt-2">
          <Input label="Promotion Name" placeholder="e.g. Summer Special" />
          <div>
            <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>Description</label>
            <textarea
              className="w-full h-20 px-3 py-2 rounded-xl bg-input border border-input text-input placeholder:text-input-placeholder outline-none transition-all"
              style={{ color: 'var(--color-input-text)' }}
              placeholder="Describe the promotion..."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Coupon Code" placeholder="e.g. SUMMER25" />
            <Select
              label="Type"
              value="percentage"
              onValueChange={() => {}}
              options={[
                { value: 'percentage', label: 'Percentage Off' },
                { value: 'fixed', label: 'Fixed Amount' },
                { value: 'bogo', label: 'Buy One Get One' },
                { value: 'free_item', label: 'Free Item' },
              ]}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Discount Value" type="number" placeholder="20" />
            <Input label="Min Order ($)" type="number" placeholder="0" />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" className="flex-1" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button className="flex-1" onClick={() => setShowAddModal(false)}>Create Promotion</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
