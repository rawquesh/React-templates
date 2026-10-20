import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Plus, MoreHorizontal, Mail, Phone, MapPin, Calendar,
  TrendingUp, Clock, CreditCard, User, X, ChevronRight, ChevronLeft,
  Download, UserCheck, UserX, Edit2, Shield
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, Badge, Avatar, Button, Input, Select, Progress, Modal, useToast, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui';
import { members, plans, branches, getPlanById, getBranchById, getTrainerById } from '@/data/mockData';
import type { Member, MemberStatus } from '@/data/mockData';

const statusColors: Record<MemberStatus, { variant: 'success' | 'warning' | 'danger' | 'muted'; label: string }> = {
  active: { variant: 'success', label: 'Active' },
  paused: { variant: 'warning', label: 'Paused' },
  expired: { variant: 'danger', label: 'Expired' },
  inactive: { variant: 'muted', label: 'Inactive' },
};

const Members = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [planFilter, setPlanFilter] = useState('all');
  const [branchFilter, setBranchFilter] = useState('all');
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const { toast } = useToast();
  const perPage = 10;

  const filtered = useMemo(() => {
    return members.filter((m) => {
      const name = `${m.firstName} ${m.lastName}`.toLowerCase();
      const matchSearch = name.includes(search.toLowerCase()) || m.email.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'all' || m.status === statusFilter;
      const matchPlan = planFilter === 'all' || m.planId === planFilter;
      const matchBranch = branchFilter === 'all' || m.branchId === branchFilter;
      return matchSearch && matchStatus && matchPlan && matchBranch;
    });
  }, [search, statusFilter, planFilter, branchFilter]);

  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  const stats = {
    total: members.length,
    active: members.filter(m => m.status === 'active').length,
    paused: members.filter(m => m.status === 'paused').length,
    expired: members.filter(m => m.status === 'expired').length,
  };

  return (
    <div className="space-y-5">
      {/* Stats strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Total Members', value: stats.total, icon: User, color: 'bg-blue-500' },
          { label: 'Active', value: stats.active, icon: UserCheck, color: 'bg-emerald-500' },
          { label: 'Paused', value: stats.paused, icon: Clock, color: 'bg-amber-500' },
          { label: 'Expired', value: stats.expired, icon: UserX, color: 'bg-rose-500' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="p-4 flex items-center gap-3">
              <div className={cn('p-2 rounded-lg', s.color)}>
                <s.icon className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-xs text-text-muted">{s.label}</p>
                <p className="text-lg font-bold text-text-primary tab-numeric">{s.value}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Toolbar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card padding="sm">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <Input
                icon={<Search className="h-4 w-4" />}
                placeholder="Search members by name or email..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Select
                placeholder="Status"
                value={statusFilter}
                onValueChange={(v) => { setStatusFilter(v); setCurrentPage(1); }}
                options={[
                  { label: 'All Status', value: 'all' },
                  { label: 'Active', value: 'active' },
                  { label: 'Paused', value: 'paused' },
                  { label: 'Expired', value: 'expired' },
                  { label: 'Inactive', value: 'inactive' },
                ]}
                className="w-36"
              />
              <Select
                placeholder="Plan"
                value={planFilter}
                onValueChange={(v) => { setPlanFilter(v); setCurrentPage(1); }}
                options={[
                  { label: 'All Plans', value: 'all' },
                  ...plans.map(p => ({ label: p.name, value: p.id })),
                ]}
                className="w-40"
              />
              <Select
                placeholder="Branch"
                value={branchFilter}
                onValueChange={(v) => { setBranchFilter(v); setCurrentPage(1); }}
                options={[
                  { label: 'All Branches', value: 'all' },
                  ...branches.map(b => ({ label: b.name.replace('FitCore ', ''), value: b.id })),
                ]}
                className="w-40"
              />
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant={viewMode === 'table' ? 'secondary' : 'ghost'}
                size="icon"
                onClick={() => setViewMode('table')}
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 16 16"><rect x="1" y="2" width="14" height="2" rx="1" /><rect x="1" y="7" width="14" height="2" rx="1" /><rect x="1" y="12" width="14" height="2" rx="1" /></svg>
              </Button>
              <Button
                variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                size="icon"
                onClick={() => setViewMode('grid')}
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 16 16"><rect x="1" y="1" width="6" height="6" rx="1" /><rect x="9" y="1" width="6" height="6" rx="1" /><rect x="1" y="9" width="6" height="6" rx="1" /><rect x="9" y="9" width="6" height="6" rx="1" /></svg>
              </Button>
              <Button variant="outline" size="sm" onClick={() => toast({ type: 'success', title: 'Export started', message: `Exporting ${filtered.length} member records...` })}>
                <Download className="h-3.5 w-3.5" />
                Export
              </Button>
              <Button variant="primary" size="sm" onClick={() => setShowAddModal(true)}>
                <Plus className="h-3.5 w-3.5" />
                Add Member
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Table view */}
      <AnimatePresence mode="wait">
        {viewMode === 'table' ? (
          <motion.div
            key="table"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Card padding="none" className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Member</th>
                      <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Plan</th>
                      <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3 hidden md:table-cell">Branch</th>
                      <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3 hidden lg:table-cell">Joined</th>
                      <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3 hidden xl:table-cell">Attendance</th>
                      <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Status</th>
                      <th className="text-right text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {paginated.map((member) => {
                      const plan = getPlanById(member.planId);
                      const branch = getBranchById(member.branchId);
                      return (
                        <motion.tr
                          key={member.id}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0 }}
                          className="hover:bg-gray-50/50 transition-colors cursor-pointer"
                          onClick={() => setSelectedMember(member)}
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <Avatar name={`${member.firstName} ${member.lastName}`} size="sm" />
                              <div>
                                <p className="text-sm font-medium text-text-primary">{member.firstName} {member.lastName}</p>
                                <p className="text-xs text-text-muted">{member.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <span
                                className="h-2 w-2 rounded-full flex-shrink-0"
                                style={{ backgroundColor: plan?.color }}
                              />
                              <span className="text-sm text-text-primary">{plan?.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 hidden md:table-cell">
                            <span className="text-sm text-text-secondary">{branch?.name.replace('FitCore ', '')}</span>
                          </td>
                          <td className="px-4 py-3 hidden lg:table-cell">
                            <span className="text-sm text-text-secondary tab-numeric">
                              {new Date(member.joinDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </span>
                          </td>
                          <td className="px-4 py-3 hidden xl:table-cell">
                            <div className="flex items-center gap-2">
                              <Progress value={member.attendanceRate} size="sm" variant={member.attendanceRate >= 80 ? 'success' : member.attendanceRate >= 50 ? 'warning' : 'danger'} className="w-16" />
                              <span className="text-xs text-text-muted tab-numeric w-8">{member.attendanceRate}%</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <Badge variant={statusColors[member.status].variant}>{statusColors[member.status].label}</Badge>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <button
                                  className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-gray-100 transition-colors"
                                  onClick={(e) => { e.stopPropagation(); }}
                                >
                                  <MoreHorizontal className="h-4 w-4" />
                                </button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => setSelectedMember(member)}>
                                  <User className="h-3.5 w-3.5" /> View details
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => toast({ type: 'success', title: 'Message sent', message: `Message sent to ${member.firstName} ${member.lastName}` })}>
                                  <Mail className="h-3.5 w-3.5" /> Send message
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
                <p className="text-xs text-text-muted">
                  Showing {((currentPage - 1) * perPage) + 1}–{Math.min(currentPage * perPage, filtered.length)} of {filtered.length}
                </p>
                <div className="flex items-center gap-1">
                  <Button variant="outline" size="icon" className="h-8 w-8" disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).slice(Math.max(0, currentPage - 3), currentPage + 2).map((p) => (
                    <Button
                      key={p}
                      variant={p === currentPage ? 'primary' : 'outline'}
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setCurrentPage(p)}
                    >
                      <span className="text-xs">{p}</span>
                    </Button>
                  ))}
                  <Button variant="outline" size="icon" className="h-8 w-8" disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {paginated.map((member, i) => {
              const plan = getPlanById(member.planId);
              const branch = getBranchById(member.branchId);
              return (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <Card
                    hover
                    className="p-4 cursor-pointer"
                    onClick={() => setSelectedMember(member)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar name={`${member.firstName} ${member.lastName}`} size="md" />
                        <div>
                          <p className="text-sm font-semibold text-text-primary">{member.firstName} {member.lastName}</p>
                          <p className="text-xs text-text-muted">{member.email}</p>
                        </div>
                      </div>
                      <Badge variant={statusColors[member.status].variant}>{statusColors[member.status].label}</Badge>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <div className="bg-gray-50 rounded-lg px-3 py-2">
                        <p className="text-xs text-text-muted">Plan</p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: plan?.color }} />
                          <p className="text-sm font-medium text-text-primary">{plan?.name}</p>
                        </div>
                      </div>
                      <div className="bg-gray-50 rounded-lg px-3 py-2">
                        <p className="text-xs text-text-muted">Branch</p>
                        <p className="text-sm font-medium text-text-primary mt-0.5 truncate">{branch?.name.replace('FitCore ', '')}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs text-text-muted">
                        <TrendingUp className="h-3 w-3" />
                        {member.attendanceRate}% attendance
                      </div>
                      <div className="flex items-center gap-1 text-xs text-text-muted">
                        <Calendar className="h-3 w-3" />
                        {member.totalVisits} visits
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Member detail drawer */}
      <AnimatePresence>
        {selectedMember && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
              onClick={() => setSelectedMember(null)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-modal z-50 overflow-y-auto"
            >
              {/* Header */}
              <div className="sticky top-0 bg-white z-10 border-b border-gray-100 p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar name={`${selectedMember.firstName} ${selectedMember.lastName}`} size="lg" />
                    <div>
                      <h2 className="text-lg font-semibold text-text-primary">
                        {selectedMember.firstName} {selectedMember.lastName}
                      </h2>
                      <Badge variant={statusColors[selectedMember.status].variant} className="mt-1">
                        {statusColors[selectedMember.status].label}
                      </Badge>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedMember(null)}
                    className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-gray-100 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 space-y-6">
                {/* Contact info */}
                <section>
                  <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-3">Contact Information</h3>
                  <div className="space-y-2.5">
                    {[
                      { icon: Mail, label: 'Email', value: selectedMember.email },
                      { icon: Phone, label: 'Phone', value: selectedMember.phone },
                      { icon: MapPin, label: 'Address', value: selectedMember.address },
                      { icon: Calendar, label: 'Date of Birth', value: new Date(selectedMember.dateOfBirth).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-gray-50">
                          <item.icon className="h-3.5 w-3.5 text-text-muted" />
                        </div>
                        <div>
                          <p className="text-xs text-text-muted">{item.label}</p>
                          <p className="text-sm font-medium text-text-primary">{item.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Membership info */}
                <section>
                  <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-3">Membership</h3>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: getPlanById(selectedMember.planId)?.color }}
                      />
                      <span className="text-sm font-semibold text-text-primary">
                        {getPlanById(selectedMember.planId)?.name} Plan
                      </span>
                      <Badge variant="success" size="sm">Active</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-xs text-text-muted">Branch</p>
                        <p className="font-medium text-text-primary">{getBranchById(selectedMember.branchId)?.name.replace('FitCore ', '')}</p>
                      </div>
                      <div>
                        <p className="text-xs text-text-muted">Renewal Date</p>
                        <p className="font-medium text-text-primary">{new Date(selectedMember.renewalDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                      </div>
                      <div>
                        <p className="text-xs text-text-muted">Total Visits</p>
                        <p className="font-medium text-text-primary tab-numeric">{selectedMember.totalVisits}</p>
                      </div>
                      <div>
                        <p className="text-xs text-text-muted">Attendance Rate</p>
                        <p className="font-medium text-text-primary">{selectedMember.attendanceRate}%</p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Trainer */}
                {selectedMember.trainerId && (
                  <section>
                    <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-3">Assigned Trainer</h3>
                    <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-4">
                      <Avatar
                        name={`${getTrainerById(selectedMember.trainerId)?.firstName} ${getTrainerById(selectedMember.trainerId)?.lastName}`}
                        size="md"
                      />
                      <div>
                        <p className="text-sm font-semibold text-text-primary">
                          {getTrainerById(selectedMember.trainerId)?.firstName} {getTrainerById(selectedMember.trainerId)?.lastName}
                        </p>
                        <p className="text-xs text-text-muted">
                          {getTrainerById(selectedMember.trainerId)?.specializations.join(', ')}
                        </p>
                      </div>
                    </div>
                  </section>
                )}

                {/* Goals */}
                <section>
                  <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-3">Fitness Goals</h3>
                  <p className="text-sm text-text-secondary">{selectedMember.goals}</p>
                  {selectedMember.notes && (
                    <div className="mt-2 p-3 bg-amber-50 rounded-lg border border-amber-100">
                      <p className="text-xs text-amber-700 font-medium">Notes</p>
                      <p className="text-sm text-amber-800 mt-0.5">{selectedMember.notes}</p>
                    </div>
                  )}
                </section>

                {/* Emergency contact */}
                <section>
                  <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-3">Emergency Contact</h3>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-sm font-medium text-text-primary">{selectedMember.emergencyContact.name}</p>
                    <p className="text-xs text-text-muted mt-0.5">{selectedMember.emergencyContact.relation} · {selectedMember.emergencyContact.phone}</p>
                  </div>
                </section>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button variant="primary" size="sm" className="flex-1" onClick={() => toast({ type: 'info', title: 'Edit mode', message: 'Opening profile editor...' })}>
                    <Edit2 className="h-3.5 w-3.5" />
                    Edit Profile
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => toast({ type: 'info', title: 'Payment history', message: 'Navigating to payment records...' })}>
                    <CreditCard className="h-3.5 w-3.5" />
                    View Payments
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => {
                    toast({ type: 'warning', title: 'Member deactivated', message: `${selectedMember.firstName} ${selectedMember.lastName} has been deactivated` });
                    setSelectedMember(null);
                  }}>
                    <Shield className="h-3.5 w-3.5" />
                    Deactivate
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Add Member Modal */}
      <Modal
        open={showAddModal}
        onOpenChange={setShowAddModal}
        title="Add New Member"
        description="Create a new member profile and assign a membership plan"
        size="lg"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">First Name</label>
              <input type="text" className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400" placeholder="First name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Last Name</label>
              <input type="text" className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400" placeholder="Last name" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">Email</label>
            <input type="email" className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400" placeholder="email@example.com" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Phone</label>
              <input type="tel" className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400" placeholder="(555) 000-0000" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Membership Plan</label>
              <select className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400 bg-white">
                <option>Select a plan</option>
                {plans.map(p => <option key={p.id}>{p.name}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Branch</label>
              <select className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400 bg-white">
                <option>Select a branch</option>
                {branches.map(b => <option key={b.id}>{b.name.replace('FitCore ', '')}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Start Date</label>
              <input type="date" className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400" defaultValue="2026-04-15" />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => {
              toast({ type: 'success', title: 'Member added', message: 'New member profile has been created successfully' });
              setShowAddModal(false);
            }}>Add Member</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export { Members };
