import { useState } from 'react';
import {
  Store,
  Palette,
  Bell,
  Truck,
  CreditCard,
  Users,
  Shield,
  Link,
  Save,
  Upload,
  Plus,
  Trash2,
  ChevronRight,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Input';
import { Select } from '../components/ui/Input';
import { Toggle } from '../components/ui/Toggle';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { PageHeader } from '../components/ui/FilterBar';
import { themeConfig } from '../config/theme';
import { useToast } from '../components/ui/Toast';

const settingsSections = [
  { id: 'store', label: 'Store Profile', icon: Store },
  { id: 'branding', label: 'Branding', icon: Palette },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'shipping', label: 'Shipping', icon: Truck },
  { id: 'payments', label: 'Payment Methods', icon: CreditCard },
  { id: 'team', label: 'Team Members', icon: Users },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'integrations', label: 'Integrations', icon: Link },
];

const teamMembers = [
  { id: '1', name: 'Alex Rivera', email: 'alex@apexgoods.co', role: 'Admin', avatar: undefined },
  { id: '2', name: 'Jordan Kim', email: 'jordan@apexgoods.co', role: 'Manager', avatar: undefined },
  { id: '3', name: 'Sam Patel', email: 'sam@apexgoods.co', role: 'Staff', avatar: undefined },
];

const integrations = [
  { name: 'Shopify', description: 'Sync products and orders', connected: true, logo: 'S' },
  { name: 'Stripe', description: 'Payment processing', connected: true, logo: 'St' },
  { name: 'ShipStation', description: 'Shipping and fulfillment', connected: false, logo: 'SS' },
  { name: 'QuickBooks', description: 'Accounting sync', connected: false, logo: 'QB' },
  { name: 'Mailchimp', description: 'Email marketing', connected: true, logo: 'MC' },
];

export default function Settings() {
  const { toast } = useToast();
  const [activeSection, setActiveSection] = useState('store');
  const [saved, setSaved] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);

  const handleSave = () => {
    toast('Settings saved successfully');
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleInvite = () => {
    toast('Team invitation sent successfully', 'info');
    setShowInviteModal(false);
  };

  const handleUploadLogo = () => {
    toast('Logo upload would open a file picker — demo mode', 'info');
  };

  const handleRemoveMember = (name: string) => {
    toast(`${name} has been removed from the team`);
  };

  const handleConnect = (service: string) => {
    toast(`Connecting to ${service}...`, 'info');
  };

  const handleManage = (service: string) => {
    toast(`Managing ${service} integration...`, 'info');
  };

  return (
    <div className="max-w-[1200px] mx-auto">
      <PageHeader
        title="Settings"
        description="Manage your store configuration and preferences"
        actions={
          <Button icon={<Save className="w-4 h-4" />} onClick={handleSave}>
            {saved ? 'Saved!' : 'Save Changes'}
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-6">
        {/* Sidebar nav */}
        <div className="lg:col-span-1">
          <Card padding="sm">
            <nav className="space-y-0.5">
              {settingsSections.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveSection(id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius)] text-sm font-medium transition-colors cursor-pointer ${
                    activeSection === id
                      ? 'bg-[var(--color-primary)] text-white'
                      : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-neutral-50)] hover:text-[var(--color-text)]'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {label}
                  <ChevronRight className={`w-4 h-4 ml-auto opacity-50 ${activeSection === id ? '' : 'hidden'}`} />
                </button>
              ))}
            </nav>
          </Card>
        </div>

        {/* Content */}
        <div className="lg:col-span-3 space-y-6">
          {activeSection === 'store' && (
            <>
              <Card>
                <h2 className="text-base font-semibold text-[var(--color-text)] mb-5">Store Information</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Store Name" defaultValue={themeConfig.store.name} />
                    <Input label="Store Email" defaultValue={themeConfig.store.email} type="email" />
                  </div>
                  <Input label="Phone Number" defaultValue={themeConfig.store.phone} />
                  <Input label="Store Address" defaultValue={themeConfig.store.address} />
                  <div className="grid grid-cols-3 gap-4">
                    <Input label="City" defaultValue="San Francisco" />
                    <Input label="State" defaultValue="CA" />
                    <Input label="ZIP Code" defaultValue="94102" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Select label="Country">
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="UK">United Kingdom</option>
                      <option value="DE">Germany</option>
                    </Select>
                    <Select label="Currency">
                      <option value="USD">USD — US Dollar</option>
                      <option value="EUR">EUR — Euro</option>
                      <option value="GBP">GBP — British Pound</option>
                    </Select>
                  </div>
                  <Select label="Timezone">
                    <option value="America/Los_Angeles">Pacific Time (PT)</option>
                    <option value="America/New_York">Eastern Time (ET)</option>
                    <option value="America/Chicago">Central Time (CT)</option>
                    <option value="America/Denver">Mountain Time (MT)</option>
                  </Select>
                </div>
              </Card>

              <Card>
                <h2 className="text-base font-semibold text-[var(--color-text)] mb-5">Store Logo</h2>
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-[var(--radius-lg)] bg-[var(--color-primary)] flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                    {themeConfig.app.logoText}
                  </div>
                  <div className="space-y-3">
                    <Button variant="outline" size="sm" icon={<Upload className="w-4 h-4" />} onClick={handleUploadLogo}>
                      Upload Logo
                    </Button>
                    <p className="text-xs text-[var(--color-text-muted)]">Recommended: 200×200px, PNG or SVG</p>
                  </div>
                </div>
              </Card>
            </>
          )}

          {activeSection === 'branding' && (
            <>
              <Card>
                <h2 className="text-base font-semibold text-[var(--color-text)] mb-5">Theme Settings</h2>
                <div className="space-y-4">
                  <Input label="Primary Color" defaultValue="#2563eb" type="color" className="h-12" />
                  <Input label="Accent Color" defaultValue="#0891b2" type="color" className="h-12" />
                  <Input label="Store Tagline" defaultValue={themeConfig.store.tagline} />
                  <Textarea label="Welcome Message" defaultValue="Welcome to our store! We're glad you're here." rows={3} />
                </div>
              </Card>
              <Card>
                <h2 className="text-base font-semibold text-[var(--color-text)] mb-5">Logo Text</h2>
                <div className="space-y-4">
                  <Input label="App Name" defaultValue={themeConfig.app.name} />
                  <Input label="Logo Abbreviation" defaultValue={themeConfig.app.logoText} hint="2-4 character abbreviation shown in favicon and small logo" />
                </div>
              </Card>
            </>
          )}

          {activeSection === 'notifications' && (
            <Card>
              <h2 className="text-base font-semibold text-[var(--color-text)] mb-5">Email Notifications</h2>
              <div className="space-y-5">
                {[
                  { label: 'New Order Received', description: 'Get notified when a new order is placed', defaultChecked: true },
                  { label: 'Low Stock Alert', description: 'Alert when products fall below threshold', defaultChecked: true },
                  { label: 'Customer Registration', description: 'Alert when a new customer signs up', defaultChecked: false },
                  { label: 'Payment Received', description: 'Notification when payment is confirmed', defaultChecked: true },
                  { label: 'Daily Summary', description: 'Receive a daily summary of store activity', defaultChecked: true },
                  { label: 'Weekly Report', description: 'Receive weekly performance report', defaultChecked: true },
                ].map(({ label, description, defaultChecked }) => (
                  <div key={label} className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--color-border)] last:border-0 last:pb-0">
                    <div>
                      <p className="text-sm font-medium text-[var(--color-text)]">{label}</p>
                      <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{description}</p>
                    </div>
                    <Toggle checked={defaultChecked} onChange={() => {}} />
                  </div>
                ))}
              </div>
            </Card>
          )}

          {activeSection === 'shipping' && (
            <Card>
              <h2 className="text-base font-semibold text-[var(--color-text)] mb-5">Shipping Settings</h2>
              <div className="space-y-4">
                <Select label="Default Shipping Method">
                  <option>UPS Ground</option>
                  <option>FedEx Express</option>
                  <option>USPS Priority Mail</option>
                  <option> DHL Express</option>
                </Select>
                <Input label="Free Shipping Threshold" defaultValue="150" type="number" hint="Orders above this amount qualify for free shipping" />
                <Input label="Standard Shipping Rate" defaultValue="8.95" type="number" />
                <Input label="Express Shipping Rate" defaultValue="18.95" type="number" />
              </div>
            </Card>
          )}

          {activeSection === 'payments' && (
            <Card>
              <h2 className="text-base font-semibold text-[var(--color-text)] mb-5">Payment Methods</h2>
              <div className="space-y-3">
                {[
                  { name: 'Credit / Debit Card', detail: 'Visa, Mastercard, Amex — via Stripe', enabled: true, icon: '💳' },
                  { name: 'PayPal', detail: 'PayPal Checkout', enabled: true, icon: 'P' },
                  { name: 'Bank Transfer', detail: 'Direct bank transfer (ACH)', enabled: true, icon: 'B' },
                  { name: 'Cash on Delivery', detail: 'COD orders', enabled: false, icon: 'C' },
                ].map(({ name, detail, enabled, icon }) => (
                  <div key={name} className="flex items-center justify-between p-4 border border-[var(--color-border)] rounded-[var(--radius-lg)]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-[var(--radius)] bg-[var(--color-neutral-100)] flex items-center justify-center text-sm font-bold text-[var(--color-text-secondary)]">
                        {icon}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[var(--color-text)]">{name}</p>
                        <p className="text-xs text-[var(--color-text-muted)]">{detail}</p>
                      </div>
                    </div>
                    <Toggle checked={enabled} onChange={() => {}} />
                  </div>
                ))}
              </div>
            </Card>
          )}

          {activeSection === 'team' && (
            <>
              <Card>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-base font-semibold text-[var(--color-text)]">Team Members</h2>
                  <Button size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => setShowInviteModal(true)}>Invite Member</Button>
                </div>
                <div className="space-y-3">
                  {teamMembers.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-3 border border-[var(--color-border)] rounded-[var(--radius-lg)]">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[var(--color-neutral-200)] flex items-center justify-center text-sm font-semibold text-[var(--color-text-secondary)]">
                          {member.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[var(--color-text)]">{member.name}</p>
                          <p className="text-xs text-[var(--color-text-muted)]">{member.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="neutral" size="sm">{member.role}</Badge>
                        <button
                          onClick={() => handleRemoveMember(member.name)}
                          className="p-1.5 rounded text-[var(--color-text-muted)] hover:text-[var(--color-danger)] hover:bg-[var(--color-danger-soft)] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </>
          )}

          {activeSection === 'security' && (
            <>
              <Card>
                <h2 className="text-base font-semibold text-[var(--color-text)] mb-5">Password</h2>
                <div className="space-y-4 max-w-md">
                  <Input label="Current Password" type="password" placeholder="Enter current password" />
                  <Input label="New Password" type="password" placeholder="Enter new password" />
                  <Input label="Confirm New Password" type="password" placeholder="Confirm new password" />
                </div>
              </Card>
              <Card>
                <h2 className="text-base font-semibold text-[var(--color-text)] mb-5">Two-Factor Authentication</h2>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[var(--color-text)]">Enable 2FA</p>
                    <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Add an extra layer of security to your account</p>
                  </div>
                  <Toggle checked={false} onChange={() => {}} />
                </div>
              </Card>
            </>
          )}

          {activeSection === 'integrations' && (
            <Card>
              <h2 className="text-base font-semibold text-[var(--color-text)] mb-5">Connected Services</h2>
              <div className="space-y-3">
                {integrations.map((integration) => (
                  <div key={integration.name} className="flex items-center justify-between p-4 border border-[var(--color-border)] rounded-[var(--radius-lg)]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-[var(--radius)] bg-[var(--color-neutral-100)] flex items-center justify-center text-sm font-bold text-[var(--color-text-secondary)]">
                        {integration.logo}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[var(--color-text)]">{integration.name}</p>
                        <p className="text-xs text-[var(--color-text-muted)]">{integration.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={integration.connected ? 'success' : 'neutral'} size="sm" dot>
                        {integration.connected ? 'Connected' : 'Not connected'}
                      </Badge>
                      <Button variant="outline" size="sm" onClick={() => integration.connected ? handleManage(integration.name) : handleConnect(integration.name)}>
                        {integration.connected ? 'Manage' : 'Connect'}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Invite Member Modal */}
      <Modal
        open={showInviteModal}
        onClose={() => setShowInviteModal(false)}
        title="Invite Team Member"
        description="Send an invitation to join your store team"
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowInviteModal(false)}>Cancel</Button>
            <Button onClick={handleInvite}>Send Invitation</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input label="Full Name" placeholder="Enter full name" />
          <Input label="Email Address" type="email" placeholder="email@company.com" />
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Role</label>
            <select className="w-full h-10 px-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] cursor-pointer focus:border-[var(--color-primary)] focus:outline-none">
              <option value="staff">Staff</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}
