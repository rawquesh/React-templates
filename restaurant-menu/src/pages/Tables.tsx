import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users, DollarSign, UserCheck, Plus
} from 'lucide-react';
import { Badge, type BadgeVariant } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Drawer, Modal } from '../components/ui/Modal';
import { Select } from '../components/ui/Select';
import { Input } from '../components/ui/Input';
import { tables } from '../data/mockData';
import { formatCurrency } from '../lib/utils';

const statusConfig: Record<string, { color: BadgeVariant; label: string }> = {
  available: { color: 'success', label: 'Available' },
  occupied: { color: 'warning', label: 'Occupied' },
  reserved: { color: 'info', label: 'Reserved' },
  cleaning: { color: 'muted', label: 'Cleaning' },
};

const getStatusConfig = (status: string) => statusConfig[status] ?? { color: 'muted' as BadgeVariant, label: status };

export function Tables() {
  const [selectedTable, setSelectedTable] = useState<typeof tables[number] | null>(null);
  const [selectedBranch] = useState('b1');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [tableList, setTableList] = useState(tables);
  const [newNumber, setNewNumber] = useState('');
  const [newCapacity, setNewCapacity] = useState('4');

  const handleAddTable = () => {
    if (!newNumber.trim()) return;
    const table = {
      id: `t${Date.now()}`,
      number: newNumber.trim(),
      capacity: Math.max(1, parseInt(newCapacity) || 4),
      status: 'available',
      branchId: 'b1',
      currentOrder: null,
      server: null,
      startTime: null,
      bill: 0,
    };
    setTableList([...tableList, table]);
    setNewNumber(''); setNewCapacity('4');
    setShowAddModal(false);
  };

  const filteredTables = tableList.filter((t) =>
    selectedStatus === 'all' || t.status === selectedStatus
  );

  const stats = [
    { label: 'Available', value: tables.filter((t) => t.status === 'available').length, color: 'success' },
    { label: 'Occupied', value: tables.filter((t) => t.status === 'occupied').length, color: 'warning' },
    { label: 'Reserved', value: tables.filter((t) => t.status === 'reserved').length, color: 'info' },
    { label: 'Cleaning', value: tables.filter((t) => t.status === 'cleaning').length, color: 'muted' },
  ];

  const getStatusDuration = (startTime: string | null) => {
    if (!startTime) return '';
    const mins = Math.floor((Date.now() - new Date(startTime).getTime()) / 60000);
    if (mins < 60) return `${mins}m`;
    return `${Math.floor(mins / 60)}h ${mins % 60}m`;
  };

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>Table Management</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>Floor plan & table status overview</p>
        </div>
        <div className="flex gap-2">
          <Select
            value={selectedBranch}
            onValueChange={() => {}}
            options={[
              { value: 'b1', label: 'City Center' },
              { value: 'b2', label: 'Riverside Bistro' },
              { value: 'b3', label: 'Urban Table House' },
            ]}
            size="sm"
          />
          <Button onClick={() => setShowAddModal(true)} leftIcon={<Plus size={14} />}>Add Table</Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface border border-default rounded-2xl p-4 flex items-center gap-3 shadow-sm"
          >
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: `var(--color-${s.color})` }} />
            <div>
              <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{s.label}</p>
              <p className="text-xl font-bold" style={{ color: 'var(--color-text-primary)' }}>{s.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Status Filter */}
      <div className="flex items-center gap-2">
        {['all', 'available', 'occupied', 'reserved', 'cleaning'].map((s) => (
          <button
            key={s}
            onClick={() => setSelectedStatus(s)}
            className="px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all cursor-pointer"
            style={
              selectedStatus === s
                ? { backgroundColor: 'var(--color-primary)', color: 'var(--color-text-inverse)' }
                : { backgroundColor: 'var(--color-bg-glass)', border: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }
            }
          >
            {s}
          </button>
        ))}
      </div>

      {/* Floor Plan Grid */}
      <div className="bg-surface border border-default rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <span style={{ color: 'var(--color-primary)' }}>
            <Users size={14} />
          </span>
          <span className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>City Center — Main Floor</span>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredTables.map((table, i) => {
            const config = getStatusConfig(table.status);
            const borderColors: Record<string, string> = {
              available: 'var(--color-success)',
              occupied: 'var(--color-warning)',
              reserved: 'var(--color-info)',
              cleaning: 'var(--color-border)',
            };
            return (
              <motion.div
                key={table.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelectedTable(table)}
                className="relative p-4 rounded-xl cursor-pointer transition-all"
                style={{
                  border: `2px solid ${borderColors[table.status]}`,
                  backgroundColor: table.status === 'available' ? 'rgba(16,185,129,0.05)' :
                    table.status === 'occupied' ? 'rgba(245,158,11,0.05)' :
                    table.status === 'reserved' ? 'rgba(99,102,241,0.05)' :
                    'var(--color-bg-glass)',
                }}
              >
                <div className="text-center">
                  <p className="text-2xl mb-1">{table.status === 'occupied' ? '🪑' : table.status === 'reserved' ? '📋' : '✓'}</p>
                  <p className="text-sm font-bold" style={{ color: 'var(--color-text-primary)' }}>Table {table.number}</p>
                  <p className="text-[10px] flex items-center justify-center gap-1" style={{ color: 'var(--color-text-muted)' }}>
                    <Users size={10} /> {table.capacity}
                  </p>
                  {table.status === 'occupied' && (
                    <p className="text-[10px] font-medium mt-1" style={{ color: 'var(--color-warning)' }}>
                      {getStatusDuration(table.startTime)}
                    </p>
                  )}
                </div>
                <div className="absolute top-2 right-2">
                  <Badge variant={config.color} dot>{config.label}</Badge>
                </div>
                {table.status === 'occupied' && table.bill > 0 && (
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-[10px] font-semibold text-center" style={{ color: 'var(--color-text-primary)' }}>{formatCurrency(table.bill)}</p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Active Bills & Server Assignments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface border border-default rounded-2xl p-5 shadow-sm">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--color-text-primary)' }}>
            <DollarSign size={14} style={{ color: 'var(--color-primary)' }} />
            Active Bills
          </h3>
          <div className="space-y-3">
            {tables.filter((t) => t.status === 'occupied').map((t) => (
              <div key={t.id} className="flex items-center justify-between p-3 rounded-xl bg-glass border border-default">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(245,158,11,0.1)' }}>
                    <span style={{ color: 'var(--color-warning)' }}>☕</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>Table {t.number}</p>
                    <p className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>{t.server} · {getStatusDuration(t.startTime)}</p>
                  </div>
                </div>
                <p className="text-sm font-bold" style={{ color: 'var(--color-text-primary)' }}>{formatCurrency(t.bill)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-default rounded-2xl p-5 shadow-sm">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--color-text-primary)' }}>
            <UserCheck size={14} style={{ color: 'var(--color-primary)' }} />
            Server Assignments
          </h3>
          <div className="space-y-3">
            {['Maria Chen', 'James Park', 'Sofia Rodriguez', 'Alex Thompson'].map((name) => (
              <div key={name} className="flex items-center justify-between p-3 rounded-xl bg-glass border border-default">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center" style={{ backgroundColor: 'var(--color-primary-soft)', color: 'var(--color-primary)' }}>
                    {name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <span className="text-sm" style={{ color: 'var(--color-text-primary)' }}>{name}</span>
                </div>
                <Badge variant="primary">
                  {tables.filter((t) => t.server === name).length} tables
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Table Detail Drawer */}
      <Drawer
        open={!!selectedTable}
        onOpenChange={(open) => { if (!open) setSelectedTable(null); }}
        title={`Table ${selectedTable?.number ?? ''}`}
        width="400px"
      >
        {selectedTable ? (
          <div className="space-y-6">
            <div className="text-center p-6 rounded-xl bg-glass border border-default">
              <p className="text-4xl mb-2">{selectedTable.status === 'occupied' ? '🪑' : selectedTable.status === 'reserved' ? '📋' : '✓'}</p>
              <Badge variant={getStatusConfig(selectedTable.status).color} dot>{getStatusConfig(selectedTable.status).label}</Badge>
              <p className="text-xs mt-2" style={{ color: 'var(--color-text-muted)' }}>{selectedTable.capacity} seats</p>
            </div>

            {selectedTable.status === 'occupied' && selectedTable.currentOrder && (
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--color-text-muted)' }}>Order</span>
                  <span className="font-mono font-semibold" style={{ color: 'var(--color-primary)' }}>{selectedTable.currentOrder}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--color-text-muted)' }}>Duration</span>
                  <span style={{ color: 'var(--color-text-primary)' }}>{getStatusDuration(selectedTable.startTime)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--color-text-muted)' }}>Server</span>
                  <span style={{ color: 'var(--color-text-primary)' }}>{selectedTable.server}</span>
                </div>
                <div className="flex justify-between text-sm font-bold pt-2 border-t border-default">
                  <span style={{ color: 'var(--color-text-primary)' }}>Current Bill</span>
                  <span style={{ color: 'var(--color-primary)' }}>{formatCurrency(selectedTable.bill)}</span>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2">
              {selectedTable.status === 'available' && <Button>Open Table</Button>}
              {selectedTable.status === 'occupied' && (
                <>
                  <Button>View Order</Button>
                  <Button variant="secondary">Print Bill</Button>
                  <Button variant="secondary">Close Table</Button>
                </>
              )}
              {selectedTable.status === 'reserved' && <Button>Seat Guest</Button>}
              {selectedTable.status === 'cleaning' && <Button>Mark Available</Button>}
            </div>
          </div>
        ) : null}
      </Drawer>

      {/* Add Table Modal */}
      <Modal
        open={showAddModal}
        onOpenChange={setShowAddModal}
        title="Add Table"
        description="Add a new table to the floor plan"
        size="sm"
      >
        <div className="space-y-4 mt-2">
          <Input label="Table Number" placeholder="e.g. C5" value={newNumber} onChange={(e) => setNewNumber(e.target.value)} />
          <Input label="Capacity (seats)" type="number" min={1} placeholder="4" value={newCapacity} onChange={(e) => setNewCapacity(e.target.value)} />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button onClick={handleAddTable} disabled={!newNumber.trim()}>Add Table</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
