import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus, MapPin, Users, TrendingUp
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { branches } from '../data/mockData';
import { formatCurrency } from '../lib/utils';

export function Branches() {
  const [selectedBranch, setSelectedBranch] = useState<typeof branches[number] | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const totalRevenue = branches.reduce((a, b) => a + b.todayRevenue, 0);
  const totalOrders = branches.reduce((a, b) => a + b.todayOrders, 0);
  const avgRating = (branches.reduce((a, b) => a + b.rating, 0) / branches.length).toFixed(1);

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>Branches</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{branches.length} locations, multi-branch overview</p>
        </div>
        <Button onClick={() => setShowAddModal(true)} leftIcon={<Plus size={14} />}>Add Branch</Button>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue Today', value: formatCurrency(totalRevenue), color: 'var(--color-success)' },
          { label: 'Orders Today', value: totalOrders.toString(), color: 'var(--color-primary)' },
          { label: 'Active Branches', value: branches.length.toString(), color: 'var(--color-info)' },
          { label: 'Avg Rating', value: `${avgRating}★`, color: 'var(--color-warning)' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="bg-surface border border-default rounded-2xl p-4 shadow-sm">
            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{s.label}</p>
            <p className="text-xl font-bold mt-1" style={{ color: s.color }}>{s.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Branch Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {branches.map((branch, i) => (
          <motion.div
            key={branch.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-surface border border-default rounded-2xl overflow-hidden cursor-pointer shadow-sm"
            onClick={() => setSelectedBranch(branch)}
          >
            <div className="relative h-40 overflow-hidden">
              <img src={branch.image} alt={branch.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)' }} />
              <div className="absolute top-3 right-3">
                <Badge variant={branch.status === 'active' ? 'success' : 'muted'} dot>{branch.status === 'active' ? 'Active' : 'Inactive'}</Badge>
              </div>
              <div className="absolute bottom-3 left-4 right-4">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white">{branch.name}</h3>
                    <p className="text-xs text-white/70 flex items-center gap-1">
                      <MapPin size={10} /> {branch.address}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 rounded-full px-2 py-1" style={{ background: 'rgba(0,0,0,0.4)' }}>
                    <span style={{ color: '#f59e0b' }}>★</span>
                    <span className="text-xs font-bold text-white">{branch.rating}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5">
              <div className="grid grid-cols-4 gap-3">
                <div className="text-center">
                  <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Revenue</p>
                  <p className="text-sm font-bold" style={{ color: 'var(--color-success)' }}>{formatCurrency(branch.todayRevenue)}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Orders</p>
                  <p className="text-sm font-bold" style={{ color: 'var(--color-text-primary)' }}>{branch.todayOrders}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Tables</p>
                  <p className="text-sm font-bold" style={{ color: 'var(--color-text-primary)' }}>{branch.tables}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Staff</p>
                  <p className="text-sm font-bold" style={{ color: 'var(--color-text-primary)' }}>{branch.staff}</p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-default">
                <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                  <Users size={12} />
                  <span>{branch.manager}</span>
                </div>
                <button className="text-xs cursor-pointer" style={{ color: 'var(--color-primary)' }}>View Details</button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Comparison Widget */}
      <div className="bg-surface border border-default rounded-2xl p-5 shadow-sm">
        <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--color-text-primary)' }}>
          <TrendingUp size={14} style={{ color: 'var(--color-primary)' }} />
          Branch Performance Comparison
        </h3>
        <div className="space-y-3">
          {branches.map((b) => {
            const maxRevenue = Math.max(...branches.map((br) => br.todayRevenue));
            const pct = (b.todayRevenue / maxRevenue) * 100;
            return (
              <div key={b.id} className="flex items-center gap-3">
                <span className="text-xs font-medium w-32 truncate" style={{ color: 'var(--color-text-primary)' }}>{b.name}</span>
                <div className="flex-1 h-6 rounded-md overflow-hidden" style={{ backgroundColor: 'var(--color-bg-tertiary)' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-md"
                    style={{ backgroundColor: 'var(--color-primary)', opacity: 0.8 }}
                  />
                </div>
                <span className="text-xs font-semibold w-20 text-right" style={{ color: 'var(--color-text-primary)' }}>{formatCurrency(b.todayRevenue)}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="bg-surface border border-default rounded-2xl p-5 shadow-sm">
        <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--color-text-primary)' }}>
          <MapPin size={14} style={{ color: 'var(--color-primary)' }} />
          Branch Locations
        </h3>
        <div className="relative h-64 rounded-xl overflow-hidden flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(99,102,241,0.1))' }}>
          {branches.map((b, i) => (
            <motion.div
              key={b.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="absolute flex flex-col items-center"
              style={{ left: `${20 + (i * 20)}%`, top: `${25 + (i % 3) * 20}%` }}
            >
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-lg cursor-pointer"
                style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-text-inverse)' }}>
                {b.name.charAt(0)}
              </div>
              <span className="text-[9px] font-medium mt-1 px-1.5 py-0.5 rounded"
                style={{ backgroundColor: 'rgba(255,255,255,0.9)', color: 'var(--color-text-primary)' }}>
                {b.name}
              </span>
            </motion.div>
          ))}
          <p className="absolute bottom-4 right-4 text-xs" style={{ color: 'var(--color-text-muted)' }}>
            Interactive map — {branches.length} locations
          </p>
        </div>
      </div>

      {/* Branch Detail Modal */}
      <Modal
        open={!!selectedBranch}
        onOpenChange={(open) => { if (!open) setSelectedBranch(null); }}
        title={selectedBranch?.name || 'Branch'}
        description={selectedBranch?.address ?? ''}
        size="lg"
      >
        {selectedBranch ? (
          <div className="space-y-5 mt-2">
            <div className="relative h-44 rounded-xl overflow-hidden">
              <img src={selectedBranch.image} alt={selectedBranch.name} className="w-full h-full object-cover" />
              <div className="absolute top-3 right-3">
                <Badge variant={selectedBranch.status === 'active' ? 'success' : 'muted'} dot>
                  {selectedBranch.status === 'active' ? 'Active' : 'Inactive'}
                </Badge>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Revenue Today', value: formatCurrency(selectedBranch.todayRevenue) },
                { label: 'Orders Today', value: selectedBranch.todayOrders.toString() },
                { label: 'Tables', value: selectedBranch.tables.toString() },
                { label: 'Staff', value: selectedBranch.staff.toString() },
              ].map((s) => (
                <div key={s.label} className="text-center p-3 rounded-xl bg-glass border border-default">
                  <p className="text-sm font-bold" style={{ color: 'var(--color-text-primary)' }}>{s.value}</p>
                  <p className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>{s.label}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2" style={{ color: 'var(--color-text-muted)' }}>
                <Users size={14} /> {selectedBranch.manager} (Manager)
              </div>
              <div className="flex items-center gap-2" style={{ color: 'var(--color-text-muted)' }}>
                <span className="text-xs font-medium">Phone:</span> {selectedBranch.phone}
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>
              <TrendingUp size={14} /> Rating: <span className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>{selectedBranch.rating}★</span>
            </div>
          </div>
        ) : null}
      </Modal>

      {/* Add Branch Modal */}
      <Modal
        open={showAddModal}
        onOpenChange={setShowAddModal}
        title="Add New Branch"
        description="Add a new restaurant location"
        size="lg"
      >
        <div className="space-y-4 mt-2">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>Branch Name</label>
              <input className="w-full h-10 px-3 rounded-xl bg-input border border-input text-input placeholder:text-input-placeholder outline-none transition-all" placeholder="e.g. Downtown Express" />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>Phone</label>
              <input className="w-full h-10 px-3 rounded-xl bg-input border border-input text-input placeholder:text-input-placeholder outline-none transition-all" placeholder="+1 (555) 000-0000" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>Address</label>
            <input className="w-full h-10 px-3 rounded-xl bg-input border border-input text-input placeholder:text-input-placeholder outline-none transition-all" placeholder="Street address, city, state" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>Branch Manager</label>
              <input className="w-full h-10 px-3 rounded-xl bg-input border border-input text-input placeholder:text-input-placeholder outline-none transition-all" placeholder="Manager name" />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>Number of Tables</label>
              <input className="w-full h-10 px-3 rounded-xl bg-input border border-input text-input placeholder:text-input-placeholder outline-none transition-all" type="number" placeholder="20" />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" className="flex-1" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button className="flex-1" onClick={() => setShowAddModal(false)}>Add Branch</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
