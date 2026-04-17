import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings, Store, Building2, ShoppingBag, Receipt,
  Bell, Users, Palette, Plug, Save, Globe, QrCode
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Input';
import { Tabs } from '../components/ui/Tabs';
import { Select } from '../components/ui/Select';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import { APP_CONFIG } from '../config/appConfig';

const tabs = [
  { value: 'general', label: 'General', icon: <Settings size={14} /> },
  { value: 'branding', label: 'Brand Profile', icon: <Store size={14} /> },
  { value: 'branches', label: 'Branches', icon: <Building2 size={14} /> },
  { value: 'orders', label: 'Order Rules', icon: <ShoppingBag size={14} /> },
  { value: 'qr', label: 'QR Menu', icon: <QrCode size={14} /> },
  { value: 'taxes', label: 'Taxes & Billing', icon: <Receipt size={14} /> },
  { value: 'notifications', label: 'Notifications', icon: <Bell size={14} /> },
  { value: 'team', label: 'Team & Roles', icon: <Users size={14} /> },
  { value: 'appearance', label: 'Appearance', icon: <Palette size={14} /> },
  { value: 'integrations', label: 'Integrations', icon: <Plug size={14} /> },
];

interface SettingRowProps {
  label: string;
  description?: string;
  children: React.ReactNode;
}

function SettingRow({ label, description, children }: SettingRowProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between py-4 gap-2 border-b border-default last:border-0">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>{label}</p>
        {description && <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{description}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

interface SettingSectionProps {
  title: string;
  description?: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

function SettingSection({ title, description, icon, children }: SettingSectionProps) {
  return (
    <div className="space-y-1 mb-8">
      <div className="flex items-center gap-2 mb-3">
        <span style={{ color: 'var(--color-primary)' }}>{icon}</span>
        <div>
          <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{title}</h3>
          {description && <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{description}</p>}
        </div>
      </div>
      <div className="bg-surface border border-default rounded-2xl shadow-sm">
        {children}
        <div className="px-5 py-4 border-t border-default">
          <Button size="sm" leftIcon={<Save size={13} />}>Save Changes</Button>
        </div>
      </div>
    </div>
  );
}

function Switch({ defaultChecked }: { defaultChecked?: boolean }) {
  return (
    <SwitchPrimitive.Root
      className="w-10 h-6 rounded-full relative transition-colors"
      style={{ backgroundColor: defaultChecked ? 'var(--color-primary)' : 'var(--color-border)' }}
      defaultChecked={defaultChecked ?? false}
    >
      <SwitchPrimitive.Thumb
        className="block w-4 h-4 rounded-full bg-white shadow-sm transition-transform"
        style={{ transform: 'translateX(1px)' }}
      />
    </SwitchPrimitive.Root>
  );
}

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  const [restaurantName, setRestaurantName] = useState('ServaTable');
  const [currency, setCurrency] = useState('USD');
  const [timezone, setTimezone] = useState('America/New_York');

  return (
    <div className="max-w-full lg:max-w-250">
      <div className="mb-6">
        <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>Settings</h2>
        <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>Configure your restaurant operations platform</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 md:gap-6">
        {/* Tab Nav */}
        <div className="w-full md:w-48 shrink-0 hidden lg:block">
          <div className="sticky top-6 space-y-0.5">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer text-left"
                style={activeTab === tab.value ? { backgroundColor: 'var(--color-primary-soft)', color: 'var(--color-primary)' } : { color: 'var(--color-text-muted)' }}
              >
                <span style={{ color: 'inherit' }}>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Tabs */}
        <div className="lg:hidden w-full">
          <Tabs value={activeTab} onValueChange={setActiveTab} tabs={tabs} variant="pill" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* General */}
            {activeTab === 'general' && (
              <div>
                <SettingSection title="Restaurant Details" description="Basic information about your restaurant" icon={<Store size={16} />}>
                  <div className="px-5 space-y-4">
                    <Input label="Restaurant Name" value={restaurantName} onChange={(e) => setRestaurantName(e.target.value)} hint="This name appears on QR menus and receipts" />
                    <Input label="Contact Email" type="email" defaultValue="hello@servatable.com" />
                    <Input label="Contact Phone" type="tel" defaultValue="+1 (555) 100-0000" />
                    <Textarea label="Address" defaultValue="42 Market Street, Downtown, NY 10001" />
                  </div>
                </SettingSection>

                <SettingSection title="Regional Settings" description="Localization preferences" icon={<Globe size={16} />}>
                  <div className="px-5 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Select label="Currency" value={currency} onValueChange={setCurrency}
                        options={[
                          { value: 'USD', label: 'USD ($)' },
                          { value: 'EUR', label: 'EUR (€)' },
                          { value: 'GBP', label: 'GBP (£)' },
                          { value: 'INR', label: 'INR (₹)' },
                        ]}
                      />
                      <Select label="Timezone" value={timezone} onValueChange={setTimezone}
                        options={[
                          { value: 'America/New_York', label: 'Eastern Time' },
                          { value: 'America/Chicago', label: 'Central Time' },
                          { value: 'America/Los_Angeles', label: 'Pacific Time' },
                          { value: 'Europe/London', label: 'GMT' },
                        ]}
                      />
                    </div>
                    <Select label="Date Format" value="mdy" onValueChange={() => {}}
                      options={[
                        { value: 'mdy', label: 'MM/DD/YYYY' },
                        { value: 'dmy', label: 'DD/MM/YYYY' },
                        { value: 'ymd', label: 'YYYY-MM-DD' },
                      ]}
                    />
                  </div>
                </SettingSection>
              </div>
            )}

            {/* Branding */}
            {activeTab === 'branding' && (
              <SettingSection title="Brand Profile" description="Customize your restaurant's visual identity" icon={<Palette size={16} />}>
                <div className="px-5 space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div className="w-20 h-20 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--color-primary), #60a5fa)' }}>
                      <span className="font-black text-2xl" style={{ color: 'var(--color-text-inverse)' }}>S</span>
                    </div>
                    <div>
                      <Button variant="secondary" size="sm">Upload Logo</Button>
                      <p className="text-[10px] mt-1" style={{ color: 'var(--color-text-muted)' }}>PNG, JPG up to 2MB. Recommended: 512x512px</p>
                    </div>
                  </div>
                  <Input label="Restaurant Tagline" defaultValue="Fresh. Flavorful. Forever." />
                  <div>
                    <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>Accent Color</label>
                    <div className="flex items-center gap-3">
                      <input type="color" defaultValue="#3b82f6" className="w-12 h-10 rounded-xl cursor-pointer" style={{ border: '1px solid var(--color-border)' }} />
                      <Input defaultValue="#3b82f6" className="flex-1 max-w-[140px]" />
                    </div>
                  </div>
                </div>
              </SettingSection>
            )}

            {/* QR Menu */}
            {activeTab === 'qr' && (
              <SettingSection title="QR Menu Settings" description="Configure how customers interact with your QR menu" icon={<QrCode size={16} />}>
                <div className="px-5 space-y-1">
                  <SettingRow label="Enable QR Menu" description="Allow customers to scan and order from QR codes"><Switch defaultChecked /></SettingRow>
                  <SettingRow label="Allow Reordering" description="Let customers add items to existing orders"><Switch defaultChecked /></SettingRow>
                  <SettingRow label="Show Item Images" description="Display photos on QR menu items"><Switch defaultChecked /></SettingRow>
                  <SettingRow label="Enable Guest Checkout" description="Allow ordering without account creation"><Switch defaultChecked /></SettingRow>
                  <SettingRow label="Auto-print Kitchen Tickets" description="Automatically print tickets when QR orders arrive"><Switch /></SettingRow>
                </div>
              </SettingSection>
            )}

            {/* Notifications */}
            {activeTab === 'notifications' && (
              <SettingSection title="Notification Preferences" description="Control which events trigger notifications" icon={<Bell size={16} />}>
                <div className="px-5 space-y-1">
                  {[
                    { label: 'New Orders', desc: 'Notify when a new order is placed', enabled: true },
                    { label: 'Kitchen Alerts', desc: 'Notify when items are marked ready', enabled: true },
                    { label: 'Low Stock Alerts', desc: 'Notify when items run low', enabled: true },
                    { label: 'Daily Summary', desc: 'Send end-of-day summary report', enabled: false },
                    { label: 'Staff Shift Reminders', desc: 'Remind staff of upcoming shifts', enabled: true },
                    { label: 'Customer Reviews', desc: 'Notify of new customer feedback', enabled: false },
                  ].map((notif) => (
                    <SettingRow key={notif.label} label={notif.label} description={notif.desc}>
                      <Switch defaultChecked={notif.enabled} />
                    </SettingRow>
                  ))}
                </div>
              </SettingSection>
            )}

            {/* Order Rules */}
            {activeTab === 'orders' && (
              <SettingSection title="Order Rules" description="Configure order processing behavior" icon={<ShoppingBag size={16} />}>
                <div className="px-5 space-y-4">
                  <Input label="Minimum Order Value" type="number" defaultValue="0" hint="Minimum cart total to place order" />
                  <Input label="Maximum Order Items" type="number" defaultValue="50" hint="Maximum items per order" />
                  <Input label="Order Timeout (minutes)" type="number" defaultValue="15" hint="Auto-cancel unconfirmed orders" />
                  <Select label="Default Order Status" value="new" onValueChange={() => {}}
                    options={[
                      { value: 'new', label: 'New' },
                      { value: 'confirmed', label: 'Confirmed' },
                    ]}
                  />
                </div>
              </SettingSection>
            )}

            {/* Taxes */}
            {activeTab === 'taxes' && (
              <SettingSection title="Tax & Billing" description="Configure tax rates and billing preferences" icon={<Receipt size={16} />}>
                <div className="px-5 space-y-4">
                  <Input label="Tax Rate (%)" type="number" defaultValue="8.875" hint="Default tax rate applied to orders" />
                  <SettingRow label="Include Tax in Display Prices" description="Show prices with tax included"><Switch defaultChecked /></SettingRow>
                  <Input label="Invoice Prefix" defaultValue="INV" />
                </div>
              </SettingSection>
            )}

            {/* Team */}
            {activeTab === 'team' && (
              <SettingSection title="Team & Roles" description="Manage staff roles and permissions" icon={<Users size={16} />}>
                <div className="px-5 space-y-3">
                  {APP_CONFIG.staffRoles.map((role) => (
                    <div key={role} className="flex items-center justify-between py-3 border-b border-default last:border-0">
                      <span className="text-sm" style={{ color: 'var(--color-text-primary)' }}>{role}</span>
                      <Button variant="ghost" size="xs">Permissions</Button>
                    </div>
                  ))}
                  <Button variant="secondary" size="sm" className="mt-2" leftIcon={<Users size={13} />}>Invite Team Member</Button>
                </div>
              </SettingSection>
            )}

            {/* Branches */}
            {activeTab === 'branches' && (
              <SettingSection title="Branch Settings" description="Manage multi-location settings" icon={<Building2 size={16} />}>
                <div className="px-5 space-y-4">
                  <SettingRow label="Multi-Branch Mode" description="Enable management across multiple locations"><Switch defaultChecked /></SettingRow>
                  <Select label="Default Branch" value="b1" onValueChange={() => {}}
                    options={[
                      { value: 'b1', label: 'City Center' },
                      { value: 'b2', label: 'Riverside Bistro' },
                      { value: 'b3', label: 'Urban Table House' },
                    ]}
                  />
                </div>
              </SettingSection>
            )}

            {/* Appearance */}
            {activeTab === 'appearance' && (
              <SettingSection title="Appearance" description="Customize the admin panel look" icon={<Palette size={16} />}>
                <div className="px-5 space-y-4">
                  <Select label="Sidebar Position" value="left" onValueChange={() => {}}
                    options={[
                      { value: 'left', label: 'Left (Default)' },
                      { value: 'right', label: 'Right' },
                    ]}
                  />
                  <SettingRow label="Compact Mode" description="Use denser spacing throughout"><Switch /></SettingRow>
                  <SettingRow label="Show Avatars" description="Display staff avatars in header"><Switch defaultChecked /></SettingRow>
                </div>
              </SettingSection>
            )}

            {/* Integrations */}
            {activeTab === 'integrations' && (
              <SettingSection title="Integrations" description="Connect third-party services" icon={<Plug size={16} />}>
                <div className="px-5 space-y-3">
                  {[
                    { name: 'Stripe', desc: 'Payment processing', connected: true, icon: '💳' },
                    { name: 'Toast POS', desc: 'POS system sync', connected: false, icon: '🍞' },
                    { name: 'Uber Eats', desc: 'Delivery integration', connected: false, icon: '🛵' },
                    { name: 'Mailchimp', desc: 'Email marketing', connected: false, icon: '📧' },
                  ].map((integration) => (
                    <div key={integration.name} className="flex items-center justify-between py-3 border-b border-default last:border-0">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{integration.icon}</span>
                        <div>
                          <p className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>{integration.name}</p>
                          <p className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>{integration.desc}</p>
                        </div>
                      </div>
                      <Button variant={integration.connected ? 'secondary' : 'primary'} size="xs">
                        {integration.connected ? 'Connected' : 'Connect'}
                      </Button>
                    </div>
                  ))}
                </div>
              </SettingSection>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
