import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Star, Users, Award, Phone, Mail, TrendingUp,
  Plus, Search, MoreHorizontal, Edit2, Eye, UserCog
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, Badge, Avatar, Button, Input, Select, Modal, useToast } from '@/components/ui';
import { trainers, branches, getBranchById } from '@/data/mockData';

const statusColors = {
  available: { variant: 'success' as const, label: 'Available' },
  busy: { variant: 'warning' as const, label: 'Busy' },
  away: { variant: 'muted' as const, label: 'Away' },
};

const Trainers = () => {
  const [search, setSearch] = useState('');
  const [branchFilter, setBranchFilter] = useState('all');
  const [selectedTrainer, setSelectedTrainer] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const { toast } = useToast();

  const filtered = trainers.filter(t => {
    const name = `${t.firstName} ${t.lastName}`.toLowerCase();
    const matchSearch = name.includes(search.toLowerCase());
    const matchBranch = branchFilter === 'all' || t.branchId === branchFilter;
    return matchSearch && matchBranch;
  });

  const selected = trainers.find(t => t.id === selectedTrainer);

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Total Trainers', value: trainers.length, icon: UserCog, color: 'bg-blue-500' },
          { label: 'Available', value: trainers.filter(t => t.status === 'available').length, icon: Users, color: 'bg-emerald-500' },
          { label: 'Avg Rating', value: '4.8', icon: Star, color: 'bg-amber-500' },
          { label: 'Total Members', value: trainers.reduce((s, t) => s + t.totalMembers, 0), icon: TrendingUp, color: 'bg-violet-500' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="p-4 flex items-center gap-3">
              <div className={cn('p-2.5 rounded-xl', s.color)}>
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
                placeholder="Search trainers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Select
                value={branchFilter}
                onValueChange={setBranchFilter}
                options={[
                  { label: 'All Branches', value: 'all' },
                  ...branches.map(b => ({ label: b.name.replace('FitCore ', ''), value: b.id })),
                ]}
                className="w-40"
              />
              <Button variant="primary" size="sm" onClick={() => setShowAddModal(true)}>
                <Plus className="h-3.5 w-3.5" />
                Add Trainer
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Trainer grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((trainer, i) => (
          <motion.div
            key={trainer.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <Card hover className="p-5 cursor-pointer" onClick={() => setSelectedTrainer(trainer.id)}>
              <div className="flex items-start gap-3">
                <Avatar
                  name={`${trainer.firstName} ${trainer.lastName}`}
                  size="lg"
                  status={trainer.status}
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-text-primary">
                        {trainer.firstName} {trainer.lastName}
                      </h3>
                      <Badge variant={statusColors[trainer.status].variant} size="sm" className="mt-1">
                        {statusColors[trainer.status].label}
                      </Badge>
                    </div>
                    <button
                      className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-gray-100 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {trainer.specializations.map((spec) => (
                  <span
                    key={spec}
                    className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="bg-gray-50 rounded-lg p-2.5 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <Star className="h-3 w-3 text-amber-500" />
                    <span className="text-sm font-semibold text-text-primary tab-numeric">{trainer.rating}</span>
                  </div>
                  <p className="text-xs text-text-muted mt-0.5">Rating</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-2.5 text-center">
                  <p className="text-sm font-semibold text-text-primary tab-numeric">{trainer.totalMembers}</p>
                  <p className="text-xs text-text-muted mt-0.5">Members</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-2.5 text-center">
                  <p className="text-sm font-semibold text-text-primary tab-numeric">{trainer.classesCount}</p>
                  <p className="text-xs text-text-muted mt-0.5">Classes</p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-text-muted">
                  <Award className="h-3 w-3" />
                  {trainer.experience}y experience
                </div>
                <span className="text-xs text-text-muted">
                  {getBranchById(trainer.branchId)?.name.replace('FitCore ', '')}
                </span>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Trainer detail modal */}
      <Modal
        open={!!selected}
        onOpenChange={() => setSelectedTrainer(null)}
        title={selected ? `${selected.firstName} ${selected.lastName}` : ''}
        description={selected?.bio}
        size="lg"
      >
        {selected && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar
                name={`${selected.firstName} ${selected.lastName}`}
                size="xl"
                status={selected.status}
              />
              <div>
                <Badge variant={statusColors[selected.status].variant}>
                  {statusColors[selected.status].label}
                </Badge>
                <p className="text-sm text-text-secondary mt-2">
                  {selected.experience} years of experience
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="h-4 w-4 text-amber-500" />
                  <span className="text-sm font-semibold text-text-primary">{selected.rating}</span>
                  <span className="text-xs text-text-muted">(based on member reviews)</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Total Members', value: selected.totalMembers },
                { label: 'Classes/Week', value: selected.classesCount },
                { label: 'Hourly Rate', value: `$${selected.hourlyRate}` },
              ].map(s => (
                <div key={s.label} className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-lg font-bold text-text-primary tab-numeric">{s.value}</p>
                  <p className="text-xs text-text-muted">{s.label}</p>
                </div>
              ))}
            </div>

            <div>
              <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-2">Specializations</h4>
              <div className="flex flex-wrap gap-1.5">
                {selected.specializations.map(s => (
                  <span key={s} className="px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-2">Certifications</h4>
              <div className="flex flex-wrap gap-1.5">
                {selected.certifications.map(c => (
                  <span key={c} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-gray-100 text-text-secondary border border-gray-200">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-2">Contact</h4>
              <div className="flex gap-3">
                <Button variant="outline" size="sm" onClick={() => window.open(`mailto:${selected.email}`)}>
                  <Mail className="h-3.5 w-3.5" />
                  {selected.email}
                </Button>
                <Button variant="outline" size="sm" onClick={() => window.open(`tel:${selected.phone}`)}>
                  <Phone className="h-3.5 w-3.5" />
                  {selected.phone}
                </Button>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="primary" size="sm" className="flex-1" onClick={() => toast({ type: 'info', title: 'Opening trainer editor', message: 'Profile editor is launching...' })}>
                <Edit2 className="h-3.5 w-3.5" />
                Edit Profile
              </Button>
              <Button variant="outline" size="sm" onClick={() => toast({ type: 'info', title: 'Trainer schedule', message: `Showing schedule for ${selected.firstName} ${selected.lastName}` })}>
                <Eye className="h-3.5 w-3.5" />
                View Schedule
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Trainer Modal */}
      <Modal
        open={showAddModal}
        onOpenChange={setShowAddModal}
        title="Add New Trainer"
        description="Add a new trainer to your team"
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
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Email</label>
              <input type="email" className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400" placeholder="trainer@fitcore.gym" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Phone</label>
              <input type="tel" className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400" placeholder="(555) 000-0000" />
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
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Years of Experience</label>
              <input type="number" className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400" placeholder="3" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">Specializations</label>
            <input type="text" className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400" placeholder="e.g., HIIT, Yoga, Strength Training" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => {
              toast({ type: 'success', title: 'Trainer added', message: 'New trainer has been added to the team' });
              setShowAddModal(false);
            }}>Add Trainer</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export { Trainers };
