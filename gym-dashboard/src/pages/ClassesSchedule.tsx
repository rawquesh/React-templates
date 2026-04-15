import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clock, Users, Plus, ChevronLeft, ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, Badge, Avatar, Button, Select, Modal, useToast } from '@/components/ui';
import { classes, branches, getTrainerById, getBranchById } from '@/data/mockData';

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const ClassesSchedule = () => {
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [branchFilter, setBranchFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const { toast } = useToast();

  const baseDate = new Date('2026-04-13');
  baseDate.setDate(baseDate.getDate() + weekOffset * 7);
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(baseDate);
    d.setDate(d.getDate() + i);
    return d;
  });

  const filtered = classes.filter(c => {
    const matchCat = categoryFilter === 'all' || c.category === categoryFilter;
    const matchBranch = branchFilter === 'all' || c.branchId === branchFilter;
    return matchCat && matchBranch;
  });

  const selected = classes.find(c => c.id === selectedClass);

  const getClassesForDay = (dayIndex: number) => {
    return filtered.filter(c => c.dayOfWeek === dayIndex)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  };

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Total Classes', value: classes.length, color: 'bg-blue-500' },
          { label: 'This Week', value: filtered.filter(c => c.status === 'scheduled').length, color: 'bg-emerald-500' },
          { label: 'Avg Occupancy', value: '84%', color: 'bg-violet-500' },
          { label: 'Total Enrollments', value: filtered.reduce((s, c) => s + c.enrolled, 0), color: 'bg-amber-500' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="p-4 flex items-center gap-3">
              <div className={cn('p-2.5 rounded-xl', s.color)}>
                <Clock className="h-4 w-4 text-white" />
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
          <div className="flex flex-col lg:flex-row gap-3 items-start lg:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              <Select
                value={categoryFilter}
                onValueChange={setCategoryFilter}
                options={[
                  { label: 'All Categories', value: 'all' },
                  { label: 'Yoga', value: 'yoga' },
                  { label: 'HIIT', value: 'hiit' },
                  { label: 'Cardio', value: 'cardio' },
                  { label: 'Strength', value: 'strength' },
                  { label: 'Spinning', value: 'spinning' },
                  { label: 'Pilates', value: 'pilates' },
                  { label: 'CrossFit', value: 'crossfit' },
                  { label: 'Zumba', value: 'zumba' },
                ]}
                className="w-40"
              />
              <Select
                value={branchFilter}
                onValueChange={setBranchFilter}
                options={[
                  { label: 'All Branches', value: 'all' },
                  ...branches.map(b => ({ label: b.name.replace('FitCore ', ''), value: b.id })),
                ]}
                className="w-40"
              />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setShowAddModal(true)}>
                <Plus className="h-3.5 w-3.5" />
                Add Class
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Week navigation */}
      <div className="flex items-center justify-between">
        <Button variant="outline" size="sm" onClick={() => setWeekOffset(o => o - 1)}>
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>
        <div className="text-sm font-medium text-text-primary">
          {weekDays[0]?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} –{' '}
          {weekDays[6]?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </div>
        <Button variant="outline" size="sm" onClick={() => setWeekOffset(o => o + 1)}>
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Weekly schedule grid */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card padding="none" className="overflow-hidden">
          <div className="grid grid-cols-7 min-w-[900px]">
            {weekDays.map((day, dayIdx) => (
              <div key={dayIdx} className="border-r border-gray-100 last:border-r-0">
                <div className={cn(
                  'p-3 text-center border-b border-gray-100',
                  day.toDateString() === new Date('2026-04-15').toDateString() && 'bg-primary-50'
                )}>
                  <p className="text-xs font-semibold text-text-muted uppercase tracking-wide">
                    {dayNames[day.getDay()]}
                  </p>
                  <p className={cn(
                    'text-lg font-bold tab-numeric mt-0.5',
                    day.toDateString() === new Date('2026-04-15').toDateString() ? 'text-primary-600' : 'text-text-primary'
                  )}>
                    {day.getDate()}
                  </p>
                </div>
                <div className="p-2 space-y-1.5 max-h-[500px] overflow-y-auto scrollbar-thin">
                  {getClassesForDay(dayIdx).map((cls) => {
                    const pct = Math.round((cls.enrolled / cls.capacity) * 100);
                    return (
                      <div
                        key={cls.id}
                        className="rounded-lg p-2 cursor-pointer transition-all hover:scale-[1.02] hover:shadow-sm"
                        style={{
                          backgroundColor: `${cls.color}12`,
                          borderLeft: `3px solid ${cls.color}`,
                        }}
                        onClick={() => setSelectedClass(cls.id)}
                      >
                        <p className="text-xs font-semibold text-text-primary leading-tight">{cls.name}</p>
                        <p className="text-xs text-text-muted mt-0.5">{cls.startTime} – {cls.endTime}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs" style={{ color: cls.color }}>{cls.room}</span>
                          <span className="text-xs text-text-muted flex items-center gap-0.5">
                            <Users className="h-2.5 w-2.5" />
                            {cls.enrolled}/{cls.capacity}
                          </span>
                        </div>
                        {pct >= 90 && (
                          <div className="mt-1 bg-rose-100 text-rose-700 text-xs px-1.5 py-0.5 rounded text-center font-medium">
                            Full
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {getClassesForDay(dayIdx).length === 0 && (
                    <p className="text-xs text-text-muted text-center py-4">No classes</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Upcoming classes list */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card padding="none">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-text-primary">Upcoming Classes</h3>
          </div>
          <div className="divide-y divide-gray-50">
            {filtered.slice(0, 8).map((cls) => {
              const pct = Math.round((cls.enrolled / cls.capacity) * 100);
              return (
                <div
                  key={cls.id}
                  className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50/50 cursor-pointer transition-colors"
                  onClick={() => setSelectedClass(cls.id)}
                >
                  <div
                    className="h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${cls.color}15`, color: cls.color }}
                  >
                    <Clock className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary">{cls.name}</p>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="text-xs text-text-muted">{dayNames[cls.dayOfWeek]} · {cls.startTime}</span>
                      <span className="text-xs text-text-muted">{cls.room}</span>
                    </div>
                  </div>
                  <div className="hidden sm:block text-right">
                    <p className="text-xs text-text-secondary">
                      {getTrainerById(cls.trainerId)?.firstName} {getTrainerById(cls.trainerId)?.lastName}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1.5">
                      <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${pct}%`, backgroundColor: cls.color }}
                        />
                      </div>
                      <span className="text-xs text-text-muted tab-numeric">{pct}%</span>
                    </div>
                  </div>
                  <Badge
                    variant={cls.status === 'scheduled' ? 'info' : cls.status === 'in-progress' ? 'success' : 'muted'}
                    size="sm"
                  >
                    {cls.status}
                  </Badge>
                </div>
              );
            })}
          </div>
        </Card>
      </motion.div>

      {/* Class detail modal */}
      <Modal
        open={!!selected}
        onOpenChange={() => setSelectedClass(null)}
        title={selected?.name}
        description={selected?.description}
        size="md"
      >
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div
                className="h-12 w-12 rounded-xl flex items-center justify-center text-white"
                style={{ backgroundColor: selected.color }}
              >
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-text-primary capitalize">{selected.category}</p>
                <p className="text-sm text-text-secondary">
                  {dayNames[selected.dayOfWeek]} · {selected.startTime} – {selected.endTime}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Room', value: selected.room },
                { label: 'Branch', value: getBranchById(selected.branchId)?.name.replace('FitCore ', '') || '' },
                { label: 'Capacity', value: `${selected.capacity} spots` },
                { label: 'Enrolled', value: `${selected.enrolled} (${Math.round((selected.enrolled / selected.capacity) * 100)}%)` },
              ].map(item => (
                <div key={item.label} className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-text-muted">{item.label}</p>
                  <p className="text-sm font-medium text-text-primary">{item.value}</p>
                </div>
              ))}
            </div>

            <div>
              <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-2">Instructor</h4>
              <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-3">
                <Avatar name={`${getTrainerById(selected.trainerId)?.firstName} ${getTrainerById(selected.trainerId)?.lastName}`} size="md" />
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    {getTrainerById(selected.trainerId)?.firstName} {getTrainerById(selected.trainerId)?.lastName}
                  </p>
                  <p className="text-xs text-text-muted">
                    {getTrainerById(selected.trainerId)?.specializations.join(', ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="primary" size="sm" className="flex-1" onClick={() => toast({ type: 'info', title: 'Editing class', message: `Opening editor for ${selected.name}` })}>
                Edit Class
              </Button>
              <Button variant="outline" size="sm" onClick={() => toast({ type: 'info', title: 'Class members', message: `Showing ${selected.enrolled} enrolled members for ${selected.name}` })}>
                View Members
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Class Modal */}
      <Modal
        open={showAddModal}
        onOpenChange={setShowAddModal}
        title="Add New Class"
        description="Schedule a new class for your members"
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">Class Name</label>
            <input type="text" className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400" placeholder="e.g., Morning HIIT Blast" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Category</label>
              <select className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400 bg-white">
                <option>Select category</option>
                {['Yoga', 'HIIT', 'Cardio', 'Strength', 'Spinning', 'Pilates', 'CrossFit', 'Zumba'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Branch</label>
              <select className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400 bg-white">
                <option>Select branch</option>
                {branches.map(b => <option key={b.id}>{b.name.replace('FitCore ', '')}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Day</label>
              <select className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400 bg-white">
                {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Start Time</label>
              <input type="time" className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400" defaultValue="09:00" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">End Time</label>
              <input type="time" className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400" defaultValue="10:00" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Room</label>
              <input type="text" className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400" placeholder="e.g., Studio A" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Capacity</label>
              <input type="number" className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400" placeholder="20" defaultValue="20" />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => {
              toast({ type: 'success', title: 'Class scheduled', message: 'New class has been added to the schedule' });
              setShowAddModal(false);
            }}>Add Class</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export { ClassesSchedule };
