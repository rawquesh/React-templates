import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings as SettingsIcon, Building2, Bell, CreditCard, Users, Palette,
  Plug, Save, Upload, Check
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, Button, Input, Badge, useToast } from '@/components/ui';
import { branches } from '@/data/mockData';

const tabs = [
  { value: 'general', label: 'General', icon: <SettingsIcon className="h-4 w-4" /> },
  { value: 'business', label: 'Business', icon: <Building2 className="h-4 w-4" /> },
  { value: 'notifications', label: 'Notifications', icon: <Bell className="h-4 w-4" /> },
  { value: 'billing', label: 'Billing', icon: <CreditCard className="h-4 w-4" /> },
  { value: 'team', label: 'Team', icon: <Users className="h-4 w-4" /> },
  { value: 'appearance', label: 'Appearance', icon: <Palette className="h-4 w-4" /> },
  { value: 'integrations', label: 'Integrations', icon: <Plug className="h-4 w-4" /> },
];

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('general');
  const { toast } = useToast();

  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Card padding="none">
          {/* Tab bar */}
          <div className="overflow-x-auto">
            <div className="flex items-center border-b border-gray-100 px-4 min-w-[700px]">
              {tabs.map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => setActiveTab(tab.value)}
                  className={cn(
                    'flex items-center gap-1.5 px-4 py-3 text-sm font-medium border-b-2 transition-all whitespace-nowrap',
                    activeTab === tab.value
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-200'
                  )}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {activeTab === 'general' && <GeneralSettings onSave={() => toast({ type: 'success', title: 'Settings saved', message: 'General settings have been updated' })} />}
            {activeTab === 'business' && <BusinessSettings onSave={() => toast({ type: 'success', title: 'Settings saved', message: 'Business settings have been updated' })} onAddBranch={() => toast({ type: 'success', title: 'Branch added', message: 'New branch has been added' })} />}
            {activeTab === 'notifications' && <NotificationSettings onSave={() => toast({ type: 'success', title: 'Settings saved', message: 'Notification preferences updated' })} />}
            {activeTab === 'billing' && <BillingSettings onSave={() => toast({ type: 'success', title: 'Settings saved', message: 'Billing settings have been updated' })} onAddPayment={() => toast({ type: 'success', title: 'Payment method added', message: 'New payment method has been added' })} />}
            {activeTab === 'team' && <TeamSettings onInvite={() => toast({ type: 'success', title: 'Invitation sent', message: 'Team invitation has been sent' })} />}
            {activeTab === 'appearance' && <AppearanceSettings onSave={() => toast({ type: 'success', title: 'Appearance updated', message: 'Your appearance preferences have been saved' })} />}
            {activeTab === 'integrations' && <IntegrationSettings onGenerate={() => toast({ type: 'success', title: 'API key generated', message: 'New API key has been generated' })} onConnect={(name: string) => toast({ type: 'success', title: 'Connected', message: `${name} has been connected successfully` })} onConfigure={(name: string) => toast({ type: 'info', title: 'Configure', message: `Opening ${name} configuration...` })} toast={toast} />}
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

const GeneralSettings = ({ onSave }: { onSave: () => void }) => (
  <div className="space-y-6 max-w-2xl">
    <div>
      <h3 className="text-base font-semibold text-text-primary mb-4">Organization</h3>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Organization Name" defaultValue="FitCore Fitness" />
          <Input label="Primary Domain" defaultValue="fitcore.gym" />
        </div>
        <Input label="Support Email" type="email" defaultValue="support@fitcore.gym" />
        <Input label="Phone Number" type="tel" defaultValue="(415) 555-0100" />
        <Input label="Website URL" defaultValue="https://fitcore.gym" />
      </div>
    </div>

    <div className="border-t border-gray-100 pt-6">
      <h3 className="text-base font-semibold text-text-primary mb-4">Timezone & Locale</h3>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-text-secondary">Timezone</label>
          <select className="w-full h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40">
            <option>America/Los_Angeles (PST/PDT)</option>
            <option>America/New_York (EST/EDT)</option>
            <option>Europe/London (GMT/BST)</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-text-secondary">Date Format</label>
          <select className="w-full h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40">
            <option>MM/DD/YYYY</option>
            <option>DD/MM/YYYY</option>
            <option>YYYY-MM-DD</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-text-secondary">Currency</label>
          <select className="w-full h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40">
            <option>USD ($)</option>
            <option>EUR (€)</option>
            <option>GBP (£)</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-text-secondary">Language</label>
          <select className="w-full h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40">
            <option>English</option>
            <option>Spanish</option>
            <option>French</option>
          </select>
        </div>
      </div>
    </div>

    <div className="flex justify-end pt-2">
      <Button variant="primary" onClick={onSave}>
        <Save className="h-4 w-4" />
        Save Changes
      </Button>
    </div>
  </div>
);

const BusinessSettings = ({ onSave, onAddBranch }: { onSave: () => void; onAddBranch: () => void }) => (
  <div className="space-y-6 max-w-2xl">
    <div>
      <h3 className="text-base font-semibold text-text-primary mb-4">Business Profile</h3>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Legal Business Name" defaultValue="FitCore Inc." />
          <Input label="Tax ID / EIN" defaultValue="12-3456789" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Industry" defaultValue="Health & Fitness" />
          <Input label="Business Type" defaultValue="Gym & Fitness Center" />
        </div>
        <Input label="Registered Address" defaultValue="123 Market Street, San Francisco, CA 94105" />
      </div>
    </div>

    <div className="border-t border-gray-100 pt-6">
      <h3 className="text-base font-semibold text-text-primary mb-4">Branches</h3>
      <div className="space-y-3">
        {branches.map((branch) => (
          <div key={branch.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary-100 flex items-center justify-center">
                <Building2 className="h-5 w-5 text-primary-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">{branch.name}</p>
                <p className="text-xs text-text-muted">{branch.address}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={branch.status === 'open' ? 'success' : 'warning'}>{branch.status}</Badge>
              <Button variant="ghost" size="sm">Edit</Button>
            </div>
          </div>
        ))}
      </div>
      <Button variant="outline" size="sm" className="mt-3" onClick={onAddBranch}>
        <Building2 className="h-3.5 w-3.5" />
        Add Branch
      </Button>
    </div>

    <div className="flex justify-end pt-2">
      <Button variant="primary" onClick={onSave}>
        <Save className="h-4 w-4" />
        Save Changes
      </Button>
    </div>
  </div>
);

const NotificationSettings = ({ onSave }: { onSave: () => void }) => {
  const [notif, setNotif] = useState({
    emailCheckin: true,
    emailPayment: true,
    emailRenewal: true,
    emailMarketing: false,
    pushCheckin: true,
    pushPayment: true,
    pushClassReminder: true,
    smsOverdue: true,
    smsLowAttendance: false,
  });

  const toggle = (key: keyof typeof notif) => setNotif(prev => ({ ...prev, [key]: !prev[key] }));

  const Toggle = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={cn(
        'relative inline-flex h-6 w-10 items-center rounded-full transition-colors',
        checked ? 'bg-primary-600' : 'bg-gray-200'
      )}
    >
      <span
        className={cn(
          'inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform',
          checked ? 'translate-x-5' : 'translate-x-1'
        )}
      />
    </button>
  );

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h3 className="text-base font-semibold text-text-primary mb-1">Email Notifications</h3>
        <p className="text-xs text-text-muted mb-4">Control which emails are sent to members and staff</p>
        <div className="space-y-4">
          {[
            { key: 'emailCheckin' as const, label: 'Check-in confirmations', desc: 'Send confirmation when a member checks in' },
            { key: 'emailPayment' as const, label: 'Payment receipts', desc: 'Send receipt after successful payments' },
            { key: 'emailRenewal' as const, label: 'Renewal reminders', desc: 'Notify 7, 3, and 1 day before membership expires' },
            { key: 'emailMarketing' as const, label: 'Marketing emails', desc: 'Send promotional offers and newsletter' },
          ].map(item => (
            <div key={item.key} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-primary">{item.label}</p>
                <p className="text-xs text-text-muted">{item.desc}</p>
              </div>
              <Toggle checked={notif[item.key]} onChange={() => toggle(item.key)} />
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-100 pt-6">
        <h3 className="text-base font-semibold text-text-primary mb-1">Push Notifications</h3>
        <p className="text-xs text-text-muted mb-4">Mobile app push notification settings</p>
        <div className="space-y-4">
          {[
            { key: 'pushCheckin' as const, label: 'Check-in alerts', desc: 'Notify staff on new check-ins' },
            { key: 'pushPayment' as const, label: 'Payment alerts', desc: 'Notify staff on new payments' },
            { key: 'pushClassReminder' as const, label: 'Class reminders', desc: 'Remind members 1 hour before class starts' },
          ].map(item => (
            <div key={item.key} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-primary">{item.label}</p>
                <p className="text-xs text-text-muted">{item.desc}</p>
              </div>
              <Toggle checked={notif[item.key]} onChange={() => toggle(item.key)} />
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-100 pt-6">
        <h3 className="text-base font-semibold text-text-primary mb-1">SMS Notifications</h3>
        <p className="text-xs text-text-muted mb-4">Text message alerts (carrier charges may apply)</p>
        <div className="space-y-4">
          {[
            { key: 'smsOverdue' as const, label: 'Overdue payment alerts', desc: 'Send SMS when payment is overdue' },
            { key: 'smsLowAttendance' as const, label: 'Low attendance warnings', desc: 'Notify when member attendance drops below 30%' },
          ].map(item => (
            <div key={item.key} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-primary">{item.label}</p>
                <p className="text-xs text-text-muted">{item.desc}</p>
              </div>
              <Toggle checked={notif[item.key]} onChange={() => toggle(item.key)} />
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <Button variant="primary" onClick={onSave}>
          <Save className="h-4 w-4" />
          Save Changes
        </Button>
      </div>
    </div>
  );
};

const BillingSettings = ({ onSave, onAddPayment }: { onSave: () => void; onAddPayment: () => void }) => (
  <div className="space-y-6 max-w-2xl">
    <div>
      <h3 className="text-base font-semibold text-text-primary mb-4">Billing Information</h3>
      <div className="space-y-4">
        <Input label="Billing Email" type="email" defaultValue="billing@fitcore.gym" />
        <Input label="Billing Address" defaultValue="123 Market Street, Suite 200, San Francisco, CA 94105" />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Invoice Prefix" defaultValue="INV" />
          <Input label="Next Invoice #" defaultValue="2026-0420" />
        </div>
      </div>
    </div>

    <div className="border-t border-gray-100 pt-6">
      <h3 className="text-base font-semibold text-text-primary mb-4">Payment Methods</h3>
      <div className="space-y-3">
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="h-10 w-14 rounded-lg bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
              VISA
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">•••• •••• •••• 4242</p>
              <p className="text-xs text-text-muted">Expires 12/2027</p>
            </div>
          </div>
          <Badge variant="success">Default</Badge>
        </div>
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="h-10 w-14 rounded-lg bg-blue-400 flex items-center justify-center text-white text-xs font-bold">
              AMEX
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">•••• •••• •••• 1234</p>
              <p className="text-xs text-text-muted">Expires 06/2026</p>
            </div>
          </div>
          <Button variant="ghost" size="sm">Set Default</Button>
        </div>
      </div>
      <Button variant="outline" size="sm" className="mt-3" onClick={onAddPayment}>
        <CreditCard className="h-3.5 w-3.5" />
        Add Payment Method
      </Button>
    </div>

    <div className="border-t border-gray-100 pt-6">
      <h3 className="text-base font-semibold text-text-primary mb-4">Invoice Settings</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-text-primary">Auto-charge on failure</p>
            <p className="text-xs text-text-muted">Automatically retry failed payments</p>
          </div>
          <button className="relative inline-flex h-6 w-10 items-center rounded-full bg-primary-600 transition-colors">
            <span className="inline-block h-4 w-4 transform rounded-full bg-white shadow translate-x-5" />
          </button>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-text-primary">Send invoices via email</p>
            <p className="text-xs text-text-muted">Automatically email invoices after billing</p>
          </div>
          <button className="relative inline-flex h-6 w-10 items-center rounded-full bg-primary-600 transition-colors">
            <span className="inline-block h-4 w-4 transform rounded-full bg-white shadow translate-x-5" />
          </button>
        </div>
      </div>
    </div>

    <div className="flex justify-end pt-2">
      <Button variant="primary" onClick={onSave}>
        <Save className="h-4 w-4" />
        Save Changes
      </Button>
    </div>
  </div>
);

const TeamSettings = ({ onInvite }: { onInvite: () => void }) => (
  <div className="space-y-6 max-w-2xl">
    <div className="flex items-center justify-between">
      <div>
        <h3 className="text-base font-semibold text-text-primary">Team Members</h3>
        <p className="text-xs text-text-muted">Manage staff access and permissions</p>
      </div>
      <Button variant="primary" size="sm" onClick={onInvite}>
        <Upload className="h-3.5 w-3.5" />
        Invite Member
      </Button>
    </div>

    <div className="space-y-3">
      {[
        { name: 'Alex Morgan', email: 'alex@fitcore.gym', role: 'Super Admin', avatar: 'AM' },
        { name: 'Sarah Johnson', email: 'sarah.j@fitcore.gym', role: 'Admin', avatar: 'SJ' },
        { name: 'Mike Chen', email: 'mike.c@fitcore.gym', role: 'Manager', avatar: 'MC' },
        { name: 'Lisa Park', email: 'lisa.p@fitcore.gym', role: 'Staff', avatar: 'LP' },
      ].map((member, i) => (
        <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-semibold">
              {member.avatar}
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">{member.name}</p>
              <p className="text-xs text-text-muted">{member.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={member.role === 'Super Admin' ? 'purple' : member.role === 'Admin' ? 'info' : 'muted'}>
              {member.role}
            </Badge>
            <Button variant="ghost" size="sm">Edit</Button>
          </div>
        </div>
      ))}
    </div>

    <div className="border-t border-gray-100 pt-6">
      <h3 className="text-base font-semibold text-text-primary mb-4">Permissions</h3>
      <div className="space-y-3">
        {['Can manage members', 'Can manage payments', 'Can manage trainers', 'Can view reports', 'Can manage settings'].map((perm) => (
          <div key={perm} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <Check className="h-4 w-4 text-emerald-500" />
            <span className="text-sm text-text-secondary">{perm}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const AppearanceSettings = ({ onSave }: { onSave: () => void }) => (
  <div className="space-y-6 max-w-2xl">
    <div>
      <h3 className="text-base font-semibold text-text-primary mb-4">Branding</h3>
      <div className="space-y-4">
        <Input label="App Name" defaultValue="FitCore Admin" />
        <Input label="Logo URL" defaultValue="https://fitcore.gym/logo.png" />
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Logo Preview</label>
          <div className="h-16 w-48 bg-primary-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-lg">FitCore</span>
          </div>
        </div>
      </div>
    </div>

    <div className="border-t border-gray-100 pt-6">
      <h3 className="text-base font-semibold text-text-primary mb-4">Color Theme</h3>
      <div className="grid grid-cols-4 gap-3">
        {[
          { color: '#3b82f6', name: 'Blue', selected: true },
          { color: '#10b981', name: 'Emerald', selected: false },
          { color: '#8b5cf6', name: 'Violet', selected: false },
          { color: '#f59e0b', name: 'Amber', selected: false },
          { color: '#ef4444', name: 'Rose', selected: false },
          { color: '#06b6d4', name: 'Cyan', selected: false },
          { color: '#ec4899', name: 'Pink', selected: false },
          { color: '#64748b', name: 'Slate', selected: false },
        ].map((c) => (
          <button
            key={c.name}
            className={cn(
              'flex items-center gap-2 p-3 rounded-xl border-2 transition-all',
              c.selected ? 'border-gray-900' : 'border-gray-100 hover:border-gray-200'
            )}
          >
            <div className="h-6 w-6 rounded-full" style={{ backgroundColor: c.color }} />
            <span className="text-xs font-medium text-text-primary">{c.name}</span>
            {c.selected && <Check className="h-3 w-3 text-gray-900 ml-auto" />}
          </button>
        ))}
      </div>
    </div>

    <div className="border-t border-gray-100 pt-6">
      <h3 className="text-base font-semibold text-text-primary mb-4">Layout</h3>
      <div className="grid grid-cols-2 gap-3">
        {[
          { name: 'Expanded Sidebar', desc: 'Full navigation visible', selected: true },
          { name: 'Collapsed Sidebar', desc: 'Icon-only navigation', selected: false },
        ].map((layout) => (
          <div
            key={layout.name}
            className={cn(
              'p-4 rounded-xl border-2 cursor-pointer transition-all',
              layout.selected ? 'border-primary-500 bg-primary-50' : 'border-gray-100 hover:border-gray-200'
            )}
          >
            <p className="text-sm font-medium text-text-primary">{layout.name}</p>
            <p className="text-xs text-text-muted mt-0.5">{layout.desc}</p>
          </div>
        ))}
      </div>
    </div>

    <div className="flex justify-end pt-2">
      <Button variant="primary" onClick={onSave}>
        <Save className="h-4 w-4" />
        Save Changes
      </Button>
    </div>
  </div>
);

const IntegrationSettings = ({ onGenerate, onConnect, onConfigure, toast }: { onGenerate: () => void; onConnect: (name: string) => void; onConfigure: (name: string) => void; toast: ReturnType<typeof useToast>['toast'] }) => (
  <div className="space-y-6 max-w-2xl">
    <div>
      <h3 className="text-base font-semibold text-text-primary mb-1">Connected Services</h3>
      <p className="text-xs text-text-muted mb-4">Manage third-party integrations and APIs</p>
    </div>

    <div className="space-y-3">
      {[
        { name: 'Stripe', desc: 'Payment processing', connected: true, color: 'bg-purple-500' },
        { name: 'Slack', desc: 'Team notifications', connected: true, color: 'bg-pink-500' },
        { name: 'Google Calendar', desc: 'Class scheduling sync', connected: true, color: 'bg-blue-500' },
        { name: 'Mailchimp', desc: 'Email marketing', connected: false, color: 'bg-amber-500' },
        { name: 'Zapier', desc: 'Automation workflows', connected: false, color: 'bg-orange-500' },
        { name: 'Twilio', desc: 'SMS notifications', connected: true, color: 'bg-red-500' },
      ].map((integration) => (
        <div key={integration.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-3">
            <div className={cn('h-10 w-10 rounded-lg flex items-center justify-center text-white font-bold text-sm', integration.color)}>
              {integration.name.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">{integration.name}</p>
              <p className="text-xs text-text-muted">{integration.desc}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {integration.connected ? (
              <>
                <Badge variant="success">Connected</Badge>
                <Button variant="ghost" size="sm" onClick={() => onConfigure(integration.name)}>Configure</Button>
              </>
            ) : (
              <Button variant="outline" size="sm" onClick={() => onConnect(integration.name)}>Connect</Button>
            )}
          </div>
        </div>
      ))}
    </div>

    <div className="border-t border-gray-100 pt-6">
      <h3 className="text-base font-semibold text-text-primary mb-4">API Access</h3>
      <div className="bg-gray-900 rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-mono text-emerald-400">sk_live_••••••••••••••••</p>
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white" onClick={() => toast({ type: 'success', title: 'Copied to clipboard', message: 'API key has been copied' })}>
            Copy
          </Button>
        </div>
        <p className="text-xs text-gray-500">Created March 2024 · Last used 2 hours ago</p>
      </div>
      <Button variant="outline" size="sm" className="mt-3" onClick={onGenerate}>
        <Plug className="h-3.5 w-3.5" />
        Generate New API Key
      </Button>
    </div>
  </div>
);

export { SettingsPage };
