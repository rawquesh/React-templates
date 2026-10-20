import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus, Search, MoreHorizontal, Edit2, Mail, Phone, Calendar, Clock
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Modal } from '../components/ui/Modal';
import { Select } from '../components/ui/Select';
import { Progress } from '../components/ui/Progress';
import { staff } from '../data/mockData';
import { APP_CONFIG } from '../config/appConfig';

export function Staff() {
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<typeof staff[number] | null>(null);
  const [staffList, setStaffList] = useState(staff);
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('Waiter');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newShift, setNewShift] = useState('Day');

  const handleAddStaff = () => {
    if (!newName.trim()) return;
    const initials = newName.trim().split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
    const member = {
      id: `s${Date.now()}`,
      name: newName.trim(),
      role: newRole,
      avatar: initials,
      email: newEmail.trim() || `${newName.trim().toLowerCase().replace(/\s+/g, '.')}@servatable.com`,
      phone: newPhone.trim(),
      status: 'active',
      branchId: 'b1',
      shift: newShift,
      tables: [],
      joinedDate: new Date().toISOString().slice(0, 10),
      ordersToday: 0,
      performance: 0,
    };
    setStaffList([member, ...staffList]);
    setNewName(''); setNewRole('Waiter'); setNewEmail(''); setNewPhone(''); setNewShift('Day');
    setShowAddModal(false);
  };

  const filteredStaff = staffList.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || s.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const roleColors: Record<string, any> = {
    'Manager': 'primary',
    'Waiter': 'info',
    'Cashier': 'success',
    'Kitchen Staff': 'warning',
    'Host': 'muted',
  };

  const statusBadge = (status: string) => (
    <Badge variant={status === 'active' ? 'success' : status === 'on-break' ? 'warning' : 'muted'} dot>
      {status === 'on-break' ? 'On Break' : status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>Staff Management</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{staff.length} team members across all roles</p>
        </div>
        <Button onClick={() => setShowAddModal(true)} leftIcon={<Plus size={14} />}>Add Staff</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Staff', value: staff.filter((s) => s.status === 'active').length, color: 'var(--color-success)' },
          { label: 'On Break', value: staff.filter((s) => s.status === 'on-break').length, color: 'var(--color-warning)' },
          { label: 'Total Orders Today', value: staff.reduce((a, s) => a + s.ordersToday, 0).toString(), color: 'var(--color-primary)' },
          { label: 'Avg Performance', value: `${Math.round(staff.reduce((a, s) => a + s.performance, 0) / staff.length)}%`, color: 'var(--color-info)' },
        ].map((s) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface border border-default rounded-2xl p-4 flex items-center gap-3 shadow-sm"
          >
            <div className="w-2 h-8 rounded-full" style={{ backgroundColor: s.color }} />
            <div>
              <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{s.label}</p>
              <p className="text-xl font-bold" style={{ color: 'var(--color-text-primary)' }}>{s.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Input
          placeholder="Search staff..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          leftIcon={<Search size={14} />}
          className="max-w-sm"
        />
        <Select
          value={roleFilter}
          onValueChange={setRoleFilter}
          options={[
            { value: 'all', label: 'All Roles' },
            ...APP_CONFIG.staffRoles.map((r) => ({ value: r, label: r }))
          ]}
          size="sm"
        />
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredStaff.map((member, i) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => setSelectedStaff(member)}
            className="bg-surface border border-default rounded-2xl p-5 cursor-pointer shadow-sm"
          >
            <div className="flex items-start justify-between mb-3">
              <Avatar fallback={member.avatar} size="lg" status={member.status === 'active' ? 'online' : member.status === 'on-break' ? 'away' : 'offline'} />
              <button className="w-7 h-7 rounded-lg transition-colors cursor-pointer" style={{ color: 'var(--color-text-muted)' }}>
                <MoreHorizontal size={14} />
              </button>
            </div>
            <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{member.name}</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{member.role}</p>
            <div className="flex items-center gap-2 mt-3">
              <Badge variant={roleColors[member.role] || 'muted'}>{member.shift} Shift</Badge>
              {statusBadge(member.status)}
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-xs">
                <span style={{ color: 'var(--color-text-muted)' }}>Orders Today</span>
                <span className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>{member.ordersToday}</span>
              </div>
              <Progress value={member.performance} color="primary" size="sm" />
              <p className="text-[10px] text-right" style={{ color: 'var(--color-text-muted)' }}>Performance: {member.performance}%</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Staff Detail Modal */}
      <Modal
        open={!!selectedStaff}
        onOpenChange={(open) => { if (!open) setSelectedStaff(null); }}
        title={selectedStaff?.name || 'Staff Member'}
        description="Staff member details"
        size="lg"
      >
        {selectedStaff ? (
          <div className="space-y-6 mt-2">
            <div className="flex items-center gap-4">
              <Avatar fallback={selectedStaff.avatar} size="xl" status={selectedStaff.status === 'active' ? 'online' : 'offline'} />
              <div>
                <h3 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>{selectedStaff.name}</h3>
                <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{selectedStaff.role}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant={roleColors[selectedStaff.role] || 'muted'}>{selectedStaff.shift} Shift</Badge>
                  {statusBadge(selectedStaff.status)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                <Mail size={14} /> {selectedStaff.email}
              </div>
              <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                <Phone size={14} /> {selectedStaff.phone}
              </div>
              <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                <Calendar size={14} /> Joined {selectedStaff.joinedDate}
              </div>
              <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                <Clock size={14} /> {selectedStaff.tables.length > 0 ? `Tables: ${selectedStaff.tables.join(', ')}` : 'No tables assigned'}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 rounded-xl bg-glass border border-default">
                <p className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)' }}>{selectedStaff.ordersToday}</p>
                <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Orders Today</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-glass border border-default">
                <p className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)' }}>{selectedStaff.performance}%</p>
                <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Performance</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-glass border border-default">
                <p className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)' }}>{selectedStaff.tables.length}</p>
                <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Tables</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" leftIcon={<Edit2 size={14} />}>Edit Profile</Button>
              <Button variant="secondary" leftIcon={<Mail size={14} />}>Send Message</Button>
            </div>
          </div>
        ) : null}
      </Modal>

      {/* Add Staff Modal */}
      <Modal
        open={showAddModal}
        onOpenChange={setShowAddModal}
        title="Add Staff Member"
        description="Add a new member to your restaurant team"
        size="md"
      >
        <div className="space-y-4 mt-2">
          <Input label="Full Name" placeholder="e.g. Alex Morgan" value={newName} onChange={(e) => setNewName(e.target.value)} />
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Role"
              value={newRole}
              onValueChange={setNewRole}
              options={['Manager', 'Waiter', 'Cashier', 'Kitchen Staff', 'Host'].map((r) => ({ value: r, label: r }))}
            />
            <Select
              label="Shift"
              value={newShift}
              onValueChange={setNewShift}
              options={['Day', 'Evening', 'Night'].map((s) => ({ value: s, label: `${s} Shift` }))}
            />
          </div>
          <Input label="Email" type="email" placeholder="alex@servatable.com" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} />
          <Input label="Phone" placeholder="+1 (555) 000-0000" value={newPhone} onChange={(e) => setNewPhone(e.target.value)} />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button onClick={handleAddStaff} disabled={!newName.trim()}>Add Staff</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
