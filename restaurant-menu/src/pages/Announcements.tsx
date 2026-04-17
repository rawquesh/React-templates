import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus, Bell, Pin, Clock, Users, Edit2, Trash2, Send, Megaphone
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { Select } from '../components/ui/Select';
import { announcements } from '../data/mockData';
import { formatDateTime } from '../lib/utils';

const categoryColors: Record<string, string> = {
  'Menu Update': 'primary',
  'Operations': 'warning',
  'Training': 'info',
  'General': 'muted',
  'Events': 'success',
};

export function Announcements() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [showCompose, setShowCompose] = useState(false);

  const filtered = announcements.filter((a) =>
    statusFilter === 'all' || a.status === statusFilter
  );

  const pinned = announcements.filter((a) => a.isPinned);

  return (
    <div className="space-y-6 max-w-[1000px]">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>Announcements</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>Staff notices, updates, and broadcasts</p>
        </div>
        <Button onClick={() => setShowCompose(true)} leftIcon={<Plus size={14} />}>New Announcement</Button>
      </div>

      {/* Pinned */}
      {pinned.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Pin size={12} style={{ color: 'var(--color-primary)' }} />
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>Pinned</span>
          </div>
          {pinned.map((ann) => (
            <motion.div
              key={ann.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-surface border border-default rounded-2xl p-5 shadow-sm"
              style={{ borderLeft: '4px solid var(--color-primary)' }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: 'var(--color-primary-soft)', color: 'var(--color-primary)' }}>
                    <Megaphone size={16} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{ann.title}</h3>
                      <Badge variant="primary" size="sm">{ann.category}</Badge>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>{ann.content}</p>
                    <div className="flex items-center gap-4 mt-3">
                      <span className="text-[10px] flex items-center gap-1" style={{ color: 'var(--color-text-muted)' }}>
                        <Users size={10} /> {ann.audience}
                      </span>
                      <span className="text-[10px] flex items-center gap-1" style={{ color: 'var(--color-text-muted)' }}>
                        <Clock size={10} /> {formatDateTime(ann.publishedAt || ann.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="xs" leftIcon={<Edit2 size={11} />}>Edit</Button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Filter */}
      <div className="flex items-center gap-2">
        {['all', 'published', 'draft', 'scheduled'].map((s) => (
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

      {/* All Announcements */}
      <div className="space-y-3">
        {filtered.map((ann, i) => (
          <motion.div
            key={ann.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-surface border border-default rounded-2xl p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: ann.status === 'published' ? 'rgba(99,102,241,0.1)' : ann.status === 'draft' ? 'var(--color-bg-tertiary)' : 'rgba(16,185,129,0.1)',
                    color: ann.status === 'published' ? 'var(--color-info)' : ann.status === 'draft' ? 'var(--color-text-muted)' : 'var(--color-success)',
                  }}>
                  <Bell size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{ann.title}</h3>
                    <Badge variant={ann.status === 'published' ? 'success' : ann.status === 'draft' ? 'muted' : 'info'} dot>{ann.status}</Badge>
                    <Badge variant={(categoryColors[ann.category] || 'muted') as any}>{ann.category}</Badge>
                  </div>
                  <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'var(--color-text-muted)' }}>{ann.content}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-[10px] flex items-center gap-1" style={{ color: 'var(--color-text-muted)' }}>
                      <Users size={10} /> {ann.audience}
                    </span>
                    <span className="text-[10px] flex items-center gap-1" style={{ color: 'var(--color-text-muted)' }}>
                      <Clock size={10} /> {formatDateTime(ann.publishedAt || ann.createdAt)}
                    </span>
                    {ann.branchIds.length < 4 && (
                      <span className="text-[10px] flex items-center gap-1" style={{ color: 'var(--color-text-muted)' }}>
                        {ann.branchIds.length} branches
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {ann.status === 'draft' && (
                  <Button variant="ghost" size="xs" leftIcon={<Send size={11} />}>Publish</Button>
                )}
                <Button variant="ghost" size="xs" leftIcon={<Edit2 size={11} />}>Edit</Button>
                <Button variant="ghost" size="xs" leftIcon={<Trash2 size={11} />} className="hover:!text-danger" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Compose Modal */}
      <Modal
        open={showCompose}
        onOpenChange={setShowCompose}
        title="New Announcement"
        description="Create a new announcement for your staff"
        size="lg"
      >
        <div className="space-y-4 mt-2">
          <Input label="Title" placeholder="Announcement title" />
          <div>
            <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>Message</label>
            <textarea
              className="w-full h-32 px-3 py-2 rounded-xl bg-input border border-input text-input placeholder:text-input-placeholder outline-none transition-all"
              style={{ color: 'var(--color-input-text)' }}
              placeholder="Write your announcement message..."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Select label="Category" value="General" onValueChange={() => {}}
              options={[
                { value: 'General', label: 'General' },
                { value: 'Menu Update', label: 'Menu Update' },
                { value: 'Operations', label: 'Operations' },
                { value: 'Training', label: 'Training' },
                { value: 'Events', label: 'Events' },
              ]}
            />
            <Select label="Audience" value="All Staff" onValueChange={() => {}}
              options={[
                { value: 'All Staff', label: 'All Staff' },
                { value: 'Kitchen Team', label: 'Kitchen Team' },
                { value: 'Front of House', label: 'Front of House' },
                { value: 'Managers', label: 'Managers' },
              ]}
            />
          </div>
          <Select label="Status" value="draft" onValueChange={() => {}}
            options={[
              { value: 'draft', label: 'Save as Draft' },
              { value: 'published', label: 'Publish Now' },
              { value: 'scheduled', label: 'Schedule' },
            ]}
          />
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" className="flex-1" onClick={() => setShowCompose(false)}>Cancel</Button>
            <Button variant="secondary" className="flex-1" onClick={() => setShowCompose(false)}>Save Draft</Button>
            <Button className="flex-1" leftIcon={<Send size={13} />} onClick={() => setShowCompose(false)}>Publish</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
