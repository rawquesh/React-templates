import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Megaphone, Pin, Plus, Search, Eye, Edit2,
  Trash2, Send, Wrench, Gift, UserCog,
  CalendarDays, Bell
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, Badge, Button, Input, Select, Modal, useToast } from '@/components/ui';
import { announcements } from '@/data/mockData';
import type { AnnouncementStatus } from '@/data/mockData';

const statusConfig: Record<AnnouncementStatus, { variant: 'success' | 'warning' | 'muted'; label: string }> = {
  published: { variant: 'success', label: 'Published' },
  draft: { variant: 'muted', label: 'Draft' },
  scheduled: { variant: 'warning', label: 'Scheduled' },
};

const categoryIcons: Record<string, React.ReactNode> = {
  general: <Megaphone className="h-4 w-4" />,
  maintenance: <Wrench className="h-4 w-4" />,
  event: <CalendarDays className="h-4 w-4" />,
  promotion: <Gift className="h-4 w-4" />,
  trainer: <UserCog className="h-4 w-4" />,
  class: <CalendarDays className="h-4 w-4" />,
};

const categoryColors: Record<string, string> = {
  general: 'bg-gray-100 text-gray-600',
  maintenance: 'bg-amber-100 text-amber-700',
  event: 'bg-blue-100 text-blue-700',
  promotion: 'bg-emerald-100 text-emerald-700',
  trainer: 'bg-violet-100 text-violet-700',
  class: 'bg-cyan-100 text-cyan-700',
};

const Announcements = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showCompose, setShowCompose] = useState(false);
  const { toast } = useToast();

  const filtered = announcements.filter(a => {
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) || a.content.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const pinned = filtered.filter(a => a.pinned);
  const regular = filtered.filter(a => !a.pinned);

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Published', value: announcements.filter(a => a.status === 'published').length, color: 'bg-emerald-500' },
          { label: 'Drafts', value: announcements.filter(a => a.status === 'draft').length, color: 'bg-gray-400' },
          { label: 'Scheduled', value: announcements.filter(a => a.status === 'scheduled').length, color: 'bg-amber-500' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="p-4 flex items-center gap-3">
              <div className={cn('h-10 w-10 rounded-xl flex items-center justify-center', s.color)}>
                <Bell className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-text-muted">{s.label}</p>
                <p className="text-xl font-bold text-text-primary tab-numeric">{s.value}</p>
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
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              <Input
                icon={<Search className="h-4 w-4" />}
                placeholder="Search announcements..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-64"
              />
              <Select
                value={statusFilter}
                onValueChange={setStatusFilter}
                options={[
                  { label: 'All Status', value: 'all' },
                  { label: 'Published', value: 'published' },
                  { label: 'Draft', value: 'draft' },
                  { label: 'Scheduled', value: 'scheduled' },
                ]}
                className="w-36"
              />
            </div>
            <Button variant="primary" size="sm" onClick={() => setShowCompose(true)}>
              <Plus className="h-3.5 w-3.5" />
              New Announcement
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Pinned */}
      {pinned.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-3 flex items-center gap-2">
            <Pin className="h-3.5 w-3.5" />
            Pinned
          </h3>
          <div className="space-y-3">
            {pinned.map((ann, i) => (
              <motion.div
                key={ann.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="p-5 border-l-4 border-l-primary-500 relative">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-primary-50">
                        {categoryIcons[ann.category]}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-sm font-semibold text-text-primary">{ann.title}</h3>
                          <Badge variant="info" size="sm">{ann.category}</Badge>
                          <Badge variant={statusConfig[ann.status].variant} size="sm">
                            {statusConfig[ann.status].label}
                          </Badge>
                        </div>
                        <p className="text-sm text-text-secondary mt-1 line-clamp-2">{ann.content}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-xs text-text-muted">By {ann.author}</span>
                          <span className="text-xs text-text-muted">·</span>
                          <span className="text-xs text-text-muted">
                            {ann.publishedAt
                              ? new Date(ann.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                              : ann.scheduledFor
                              ? `Scheduled for ${new Date(ann.scheduledFor).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
                              : 'Not published'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast({ type: 'info', title: 'View announcement', message: ann.title })}>
                        <Eye className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast({ type: 'info', title: 'Editing announcement', message: `Opening editor for: ${ann.title}` })}>
                        <Edit2 className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast({ type: 'warning', title: 'Announcement deleted', message: `"${ann.title}" has been removed` })}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* All announcements */}
      <div>
        {pinned.length > 0 && (
          <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-3">All Announcements</h3>
        )}
        <div className="space-y-3">
          {regular.map((ann, i) => (
            <motion.div
              key={ann.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={cn('p-2 rounded-lg', categoryColors[ann.category])}>
                      {categoryIcons[ann.category]}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-sm font-medium text-text-primary">{ann.title}</h3>
                        <Badge variant="muted" size="sm">{ann.category}</Badge>
                        <Badge variant={statusConfig[ann.status].variant} size="sm">
                          {statusConfig[ann.status].label}
                        </Badge>
                      </div>
                      <p className="text-sm text-text-secondary mt-1 line-clamp-2">{ann.content}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-xs text-text-muted">By {ann.author}</span>
                        <span className="text-xs text-text-muted">
                          {ann.audience.includes('all') ? 'All members' : ann.audience.join(', ')}
                        </span>
                        <span className="text-xs text-text-muted">
                          {ann.publishedAt
                            ? new Date(ann.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                            : ann.scheduledFor
                            ? `Scheduled ${new Date(ann.scheduledFor).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
                            : 'Draft'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast({ type: 'info', title: 'View announcement', message: ann.title })}>
                      <Eye className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast({ type: 'info', title: 'Editing announcement', message: `Opening editor for: ${ann.title}` })}>
                      <Edit2 className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast({ type: 'warning', title: 'Announcement deleted', message: `"${ann.title}" has been removed` })}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Compose modal */}
      <Modal
        open={showCompose}
        onOpenChange={setShowCompose}
        title="New Announcement"
        description="Create and publish an announcement to your members"
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">Title</label>
            <input
              type="text"
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400"
              placeholder="Announcement title"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">Content</label>
            <textarea
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400 resize-none"
              rows={4}
              placeholder="Write your announcement content here..."
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Category</label>
              <select className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400 bg-white">
                <option>General</option>
                <option>Maintenance</option>
                <option>Event</option>
                <option>Promotion</option>
                <option>Trainer</option>
                <option>Class</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Status</label>
              <select className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400 bg-white">
                <option>Draft</option>
                <option>Published</option>
                <option>Scheduled</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">Audience</label>
            <div className="flex flex-wrap gap-2">
              {['All Members', 'Premium Members', 'Trainers', 'Specific Branch'].map((opt) => (
                <label key={opt} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors">
                  <input type="checkbox" className="rounded border-gray-300" />
                  <span className="text-sm text-text-secondary">{opt}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setShowCompose(false)}>Cancel</Button>
            <Button variant="outline" onClick={() => {
              toast({ type: 'info', title: 'Draft saved', message: 'Your announcement has been saved as a draft' });
              setShowCompose(false);
            }}>Save as Draft</Button>
            <Button variant="primary" onClick={() => {
              toast({ type: 'success', title: 'Announcement published', message: 'Your announcement has been published to all members' });
              setShowCompose(false);
            }}>
              <Send className="h-3.5 w-3.5" />
              Publish
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export { Announcements };
