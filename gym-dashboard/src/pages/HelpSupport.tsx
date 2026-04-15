import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HelpCircle, Search, Book, MessageCircle, Mail, Phone, Video,
  ChevronRight, ExternalLink, FileText, Keyboard, LifeBuoy, MessageSquare
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, Button } from '@/components/ui';
import { useToast } from '@/components/ui';

const categories = [
  {
    icon: <Users className="h-5 w-5" />,
    title: 'Members & Attendance',
    desc: 'Manage members, check-ins, and attendance tracking',
    articles: 12,
    color: 'bg-blue-500',
    topics: [
      'How to add a new member',
      'Processing a quick check-in',
      'Managing membership statuses',
      'Bulk importing members',
      'Attendance reports and exports',
    ],
  },
  {
    icon: <CreditCard className="h-5 w-5" />,
    title: 'Payments & Billing',
    desc: 'Invoices, payment methods, and revenue tracking',
    articles: 8,
    color: 'bg-emerald-500',
    topics: [
      'Recording a payment manually',
      'Handling refunds',
      'Setting up payment methods',
      'Configuring billing cycles',
      'Exporting payment reports',
    ],
  },
  {
    icon: <CalendarDays className="h-5 w-5" />,
    title: 'Classes & Schedule',
    desc: 'Creating classes, managing trainers, and scheduling',
    articles: 10,
    color: 'bg-violet-500',
    topics: [
      'Scheduling a new class',
      'Assigning trainers to classes',
      'Managing class capacity',
      'Class cancellation policy',
      'Recurring class templates',
    ],
  },
  {
    icon: <Building2 className="h-5 w-5" />,
    title: 'Branches & Staff',
    desc: 'Multi-location setup and team management',
    articles: 7,
    color: 'bg-amber-500',
    topics: [
      'Adding a new branch',
      'Configuring branch hours',
      'Inviting staff members',
      'Setting branch permissions',
      'Branch-level reporting',
    ],
  },
  {
    icon: <BarChart3 className="h-5 w-5" />,
    title: 'Reports & Analytics',
    desc: 'Understanding your dashboard metrics',
    articles: 9,
    color: 'bg-cyan-500',
    topics: [
      'Reading the dashboard',
      'Exporting reports to PDF',
      'Revenue breakdown explained',
      'Attendance trend analysis',
      'Custom date range filters',
    ],
  },
  {
    icon: <Bell className="h-5 w-5" />,
    title: 'Announcements & Notifications',
    desc: 'Communicating with your members',
    articles: 6,
    color: 'bg-rose-500',
    topics: [
      'Creating an announcement',
      'Scheduling announcements',
      'Targeting specific audiences',
      'Email vs push notifications',
      'Managing pinned announcements',
    ],
  },
];

const shortcuts = [
  { key: '⌘', sub: 'K', label: 'Quick search' },
  { key: '⌘', sub: 'N', label: 'New member' },
  { key: '⌘', sub: 'F', label: 'Filter table' },
  { key: '⌘', sub: 'E', label: 'Export data' },
];

// These imports are needed for the category icons
import { Users, CreditCard, CalendarDays, Building2, BarChart3, Bell } from 'lucide-react';

const HelpSupport = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { toast } = useToast();

  const filteredCategories = categories.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.desc.toLowerCase().includes(search.toLowerCase()) ||
    c.topics.some(t => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="p-8 border-primary-100/50"
          style={{
            background: 'linear-gradient(135deg, var(--banner-gradient-from) 0%, var(--banner-gradient-via) 50%, var(--banner-gradient-to) 100%)',
          }}
        >
          <div className="max-w-xl mx-auto text-center">
            <div className="h-14 w-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ backgroundColor: 'var(--sidebar-active-bg)' }}
            >
              <HelpCircle className="h-7 w-7" style={{ color: '#3b82f6' }} />
            </div>
            <h1 className="text-2xl font-bold text-text-primary">Help & Support</h1>
            <p className="text-sm text-text-secondary mt-2">
              Find guides, tutorials, and contact our support team
            </p>
            <div className="mt-5 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search for help articles, guides, and topics..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-11 rounded-xl pl-11 pr-4 text-sm focus:outline-none focus:ring-2 shadow-sm"
                  style={{
                    backgroundColor: 'var(--input-bg)',
                    borderColor: 'var(--input-border)',
                    color: 'var(--input-text)',
                    '--tw-ring-color': 'var(--input-focus-ring)',
                  } as React.CSSProperties}
              />
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Keyboard shortcuts */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card padding="sm">
          <div className="flex items-center gap-6 overflow-x-auto scrollbar-thin">
            {shortcuts.map((s) => (
              <div key={s.label} className="flex items-center gap-2 flex-shrink-0">
                <div className="flex items-center gap-0.5">
                  <kbd className="px-1.5 py-0.5 rounded bg-gray-100 border border-gray-200 text-xs font-mono text-text-secondary">{s.key}</kbd>
                  <kbd className="px-1.5 py-0.5 rounded bg-gray-100 border border-gray-200 text-xs font-mono text-text-secondary">{s.sub}</kbd>
                </div>
                <span className="text-xs text-text-muted">{s.label}</span>
              </div>
            ))}
            <div className="ml-auto flex-shrink-0">
              <Button variant="ghost" size="sm">
                <Keyboard className="h-3.5 w-3.5" />
                View all shortcuts
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Main content */}
      {!selectedCategory ? (
        <>
          {/* Categories grid */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wide mb-3">
              {search ? `${filteredCategories.length} result${filteredCategories.length !== 1 ? 's' : ''}` : 'Browse by category'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredCategories.map((cat, i) => (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                >
                  <Card
                    hover
                    className="p-5 cursor-pointer"
                    onClick={() => setSelectedCategory(cat.title)}
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn('h-10 w-10 rounded-xl flex items-center justify-center text-white flex-shrink-0', cat.color)}>
                        {cat.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-text-primary">{cat.title}</h3>
                        <p className="text-xs text-text-muted mt-0.5">{cat.desc}</p>
                        <p className="text-xs text-primary-600 mt-2 font-medium">{cat.articles} articles</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-text-muted flex-shrink-0 mt-1" />
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact support */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wide mb-3">Contact Support</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  icon: <MessageSquare className="h-5 w-5" />,
                  title: 'Live Chat',
                  desc: 'Chat with our support team',
                  action: 'Start Chat',
                  color: 'bg-emerald-500',
                  available: true,
                },
                {
                  icon: <Mail className="h-5 w-5" />,
                  title: 'Email Support',
                  desc: 'support@fitcore.gym',
                  action: 'Send Email',
                  color: 'bg-blue-500',
                  available: true,
                },
                {
                  icon: <Video className="h-5 w-5" />,
                  title: 'Video Tutorials',
                  desc: 'Step-by-step guides on YouTube',
                  action: 'Watch Now',
                  color: 'bg-violet-500',
                  available: true,
                },
              ].map((item) => (
                <Card key={item.title} hover className="p-5 cursor-pointer" onClick={() => {
                  if (item.title === 'Email Support') {
                    window.open('mailto:support@fitcore.gym?subject=Support Request');
                  } else if (item.title === 'Video Tutorials') {
                    toast({ type: 'info', title: 'Opening tutorials', message: 'YouTube tutorials will open in a new tab' });
                  } else {
                    toast({ type: 'info', title: 'Live chat', message: 'Connecting to support chat...' });
                  }
                }}>
                  <div className="flex items-center gap-3">
                    <div className={cn('h-10 w-10 rounded-xl flex items-center justify-center text-white flex-shrink-0', item.color)}>
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-text-primary">{item.title}</h3>
                        {item.available && (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        )}
                      </div>
                      <p className="text-xs text-text-muted mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <span className="text-xs font-medium text-primary-600">{item.action}</span>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>

          {/* FAQ */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <Card padding="none">
              <div className="p-4 border-b border-gray-100">
                <h3 className="text-sm font-semibold text-text-primary">Frequently Asked Questions</h3>
              </div>
              <div className="divide-y divide-gray-50">
                {[
                  {
                    q: 'How do I reset my admin password?',
                    a: 'Go to Settings → Team, select your profile, and click "Reset Password". If you\'re locked out, contact support@fitcore.gym with your account details.',
                  },
                  {
                    q: 'Can I export member data to CSV?',
                    a: 'Yes. Navigate to Members, use the filters to narrow down results, then click the Export button. You can export all members or just the filtered selection.',
                  },
                  {
                    q: 'How do I set up a new branch?',
                    a: 'Go to Settings → Business → Branches and click "Add Branch". Fill in the location details, operating hours, and assign a branch manager.',
                  },
                  {
                    q: 'Does the system support automatic renewals?',
                    a: 'Yes. Membership renewals are processed automatically based on the plan\'s billing cycle. You\'ll receive a notification 7 days before a renewal is processed.',
                  },
                  {
                    q: 'How do I upgrade to a multi-branch plan?',
                    a: 'Contact our sales team at sales@fitcore.gym or upgrade through Settings → Billing. Multi-branch plans start at $99/month.',
                  },
                ].map((faq) => (
                  <div key={faq.q} className="p-4 hover:bg-gray-50/50 transition-colors">
                    <p className="text-sm font-medium text-text-primary">{faq.q}</p>
                    <p className="text-sm text-text-secondary mt-1">{faq.a}</p>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="p-5 border-blue-100/50"
                style={{
                  background: 'linear-gradient(135deg, var(--resource-docs-from), var(--resource-docs-to))',
                }}
              >
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-xl bg-blue-500 flex items-center justify-center text-white flex-shrink-0">
                    <Book className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-text-primary">Documentation</h3>
                    <p className="text-xs text-text-secondary mt-1">Comprehensive guides and API reference</p>
                    <Button variant="ghost" size="sm" className="mt-2 h-7">
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open Docs
                    </Button>
                  </div>
                </div>
              </Card>
              <Card className="p-5 border-emerald-100/50"
                style={{
                  background: 'linear-gradient(135deg, var(--resource-status-from), var(--resource-status-to))',
                }}
              >
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white flex-shrink-0">
                    <LifeBuoy className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-text-primary">System Status</h3>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      <p className="text-xs text-emerald-700 font-medium">All systems operational</p>
                    </div>
                    <p className="text-xs text-text-muted mt-1">Last checked: just now</p>
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>
        </>
      ) : (
        /* Category detail view */
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSelectedCategory(null)}
            className="mb-4"
          >
            ← Back to Help Center
          </Button>

          {(() => {
            const cat = categories.find(c => c.title === selectedCategory);
            if (!cat) return null;
            return (
              <>
                <Card className="p-6 mb-4">
                  <div className="flex items-center gap-4">
                    <div className={cn('h-12 w-12 rounded-xl flex items-center justify-center text-white', cat.color)}>
                      {cat.icon}
                    </div>
                    <div>
                      <h1 className="text-lg font-bold text-text-primary">{cat.title}</h1>
                      <p className="text-sm text-text-secondary">{cat.desc}</p>
                    </div>
                  </div>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-3">
                    {cat.topics.map((topic, i) => (
                      <motion.div
                        key={topic}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <Card
                          hover
                          className="p-4 cursor-pointer flex items-center justify-between"
                          onClick={() => toast({ type: 'info', title: 'Opening article', message: topic })}
                        >
                          <div className="flex items-center gap-3">
                            <FileText className="h-4 w-4 text-primary-500 flex-shrink-0" />
                            <span className="text-sm font-medium text-text-primary">{topic}</span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-text-muted" />
                        </Card>
                      </motion.div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <Card className="p-4">
                      <h3 className="text-sm font-semibold text-text-primary mb-3">Need more help?</h3>
                      <div className="space-y-2">
                        <Button variant="secondary" size="sm" className="w-full justify-start" onClick={() => window.open('mailto:support@fitcore.gym')}>
                          <Mail className="h-3.5 w-3.5" />
                          Email support
                        </Button>
                        <Button variant="secondary" size="sm" className="w-full justify-start" onClick={() => toast({ type: 'info', title: 'Starting chat', message: 'Connecting to support...' })}>
                          <MessageCircle className="h-3.5 w-3.5" />
                          Live chat
                        </Button>
                        <Button variant="secondary" size="sm" className="w-full justify-start" onClick={() => toast({ type: 'info', title: 'Scheduling call', message: 'Opening scheduling page...' })}>
                          <Phone className="h-3.5 w-3.5" />
                          Book a call
                        </Button>
                      </div>
                    </Card>
                  </div>
                </div>
              </>
            );
          })()}
        </motion.div>
      )}
    </div>
  );
};

export { HelpSupport };
