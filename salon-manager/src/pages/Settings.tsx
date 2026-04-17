import { useState } from 'react'
import { motion } from 'framer-motion'
import {
	Settings, Building, Bell, CreditCard, Users, Palette, Plug,
	Shield, Mail, Phone, Globe, Save, Check
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { cn } from '@/lib/utils'
import { appConfig } from '@/config/appConfig'

const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const itemVariants = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } } }

const settingTabs = [
	{ id: 'general', label: 'General', icon: <Settings className="w-4 h-4" /> },
	{ id: 'business', label: 'Business', icon: <Building className="w-4 h-4" /> },
	{ id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
	{ id: 'billing', label: 'Billing', icon: <CreditCard className="w-4 h-4" /> },
	{ id: 'team', label: 'Team', icon: <Users className="w-4 h-4" /> },
	{ id: 'appearance', label: 'Appearance', icon: <Palette className="w-4 h-4" /> },
	{ id: 'integrations', label: 'Integrations', icon: <Plug className="w-4 h-4" /> },
	{ id: 'security', label: 'Security', icon: <Shield className="w-4 h-4" /> },
]

export function SettingsPage() {
	const [activeTab, setActiveTab] = useState('general')
	const [saved, setSaved] = useState(false)

	const handleSave = () => {
		setSaved(true)
		setTimeout(() => setSaved(false), 2000)
	}

	return (
		<motion.div variants={containerVariants} initial="hidden" animate="show" className="p-6">
			<div className="flex flex-col lg:flex-row gap-6">
				{/* Sidebar tabs */}
				<motion.div variants={itemVariants} className="lg:w-56 flex-shrink-0">
					<div className="rounded-xl border bg-white/90 dark:bg-slate-900/90 border-slate-200/80 dark:border-slate-700/80 overflow-hidden">
						{settingTabs.map(tab => (
							<button
								key={tab.id}
								onClick={() => setActiveTab(tab.id)}
								className={cn(
									'w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors text-left',
									activeTab === tab.id
										? 'bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 border-l-2 border-blue-500'
										: 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 border-l-2 border-transparent'
								)}
							>
								{tab.icon}
								{tab.label}
							</button>
						))}
					</div>
				</motion.div>

				{/* Content */}
				<motion.div variants={itemVariants} className="flex-1 space-y-6">
					{activeTab === 'general' && (
						<Card className="p-6">
							<h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-6">General Settings</h3>
							<div className="space-y-5">
								<div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
									<div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center">
										<Settings className="w-6 h-6 text-white" />
									</div>
									<div>
										<p className="font-semibold text-slate-900 dark:text-slate-100">{appConfig.name}</p>
										<p className="text-sm text-slate-500">{appConfig.fullName}</p>
									</div>
								</div>
								<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
									<Input label="Business Name" defaultValue="Auralis Care" />
									<Input label="Contact Email" type="email" defaultValue="hello@auralis.care" />
									<Input label="Phone Number" defaultValue="(415) 555-0100" />
									<Input label="Website" defaultValue="https://auralis.care" />
								</div>
								<Select value="salon" onValueChange={() => {}}
									options={appConfig.domainModes} placeholder="Domain Mode" />
								<div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
									<Button onClick={handleSave}>{saved ? <><Check className="w-4 h-4" /> Saved</> : <><Save className="w-4 h-4" /> Save Changes</>}</Button>
								</div>
							</div>
						</Card>
					)}

					{activeTab === 'business' && (
						<Card className="p-6">
							<h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-6">Business Profile</h3>
							<div className="space-y-4">
								<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
									<Input label="Business Type" defaultValue="Salon & Spa" />
									<Input label="Tax ID / EIN" defaultValue="12-3456789" />
									<Input label="Address" defaultValue="100 Market St, San Francisco, CA 94105" />
									<Input label="Currency" defaultValue="USD ($)" />
								</div>
								<div>
									<label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 block">Business Description</label>
									<textarea className="w-full h-24 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 resize-none" defaultValue="A premium salon, spa, clinic & wellness appointment management platform." />
								</div>
								<div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
									<Button onClick={handleSave}>{saved ? <><Check className="w-4 h-4" /> Saved</> : <><Save className="w-4 h-4" /> Save Changes</>}</Button>
								</div>
							</div>
						</Card>
					)}

					{activeTab === 'notifications' && (
						<Card className="p-6">
							<h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-6">Notification Preferences</h3>
							<div className="space-y-4">
								{[
									{ label: 'Email notifications', desc: 'Receive email alerts for new bookings and cancellations', enabled: true },
									{ label: 'SMS reminders', desc: 'Send automated reminders to clients before appointments', enabled: true },
									{ label: 'Push notifications', desc: 'Browser push notifications for real-time updates', enabled: false },
									{ label: 'Daily digest', desc: 'Receive a daily summary email each morning', enabled: true },
									{ label: 'Staff schedule alerts', desc: 'Notify staff of schedule changes', enabled: true },
									{ label: 'Payment alerts', desc: 'Alert when payments are received or overdue', enabled: true },
								].map((item, i) => (
									<div key={i} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 dark:border-slate-800">
										<div>
											<p className="text-sm font-medium text-slate-900 dark:text-slate-100">{item.label}</p>
											<p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
										</div>
										<button
											className={cn(
												'relative w-11 h-6 rounded-full transition-colors duration-200',
												item.enabled ? 'bg-blue-500' : 'bg-slate-200 dark:bg-slate-700'
											)}
											style={{ width: 44, height: 24 }}
										>
											<span className={cn(
												'absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200',
												item.enabled ? 'translate-x-5' : 'translate-x-0.5'
											)} />
										</button>
									</div>
								))}
							</div>
						</Card>
					)}

					{activeTab === 'appearance' && (
						<Card className="p-6">
							<h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-6">Appearance</h3>
							<div className="space-y-6">
								<div>
									<p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Theme</p>
									<div className="grid grid-cols-3 gap-3">
										{[
											{ label: 'Light', desc: 'Bright & airy', active: true },
											{ label: 'Duo', desc: 'Dark sidebar', active: false },
											{ label: 'Dark', desc: 'Full dark', active: false },
										].map((theme, i) => (
											<button key={i} className={cn(
												'p-4 rounded-xl border-2 text-left transition-all',
												theme.active ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
											)}>
												<div className="w-full h-12 rounded-lg mb-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
												<p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{theme.label}</p>
												<p className="text-xs text-slate-400">{theme.desc}</p>
											</button>
										))}
									</div>
								</div>
								<div>
									<p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Accent Color</p>
									<div className="flex gap-2">
										{['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#06b6d4'].map((color, i) => (
											<button key={i} className={cn(
												'w-9 h-9 rounded-full border-2 transition-transform hover:scale-110',
												i === 0 ? 'border-slate-900 dark:border-white' : 'border-transparent'
											)} style={{ backgroundColor: color }} />
										))}
									</div>
								</div>
							</div>
						</Card>
					)}

					{activeTab === 'billing' && (
						<Card className="p-6">
							<h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-6">Billing & Subscription</h3>
							<div className="space-y-4">
								<div className="p-4 rounded-xl border-2 border-blue-500/30 bg-blue-50/50 dark:bg-blue-950/20">
									<div className="flex items-center justify-between mb-3">
										<div>
											<p className="font-semibold text-slate-900 dark:text-slate-100">Professional Plan</p>
											<p className="text-sm text-slate-500">Unlimited appointments, staff & branches</p>
										</div>
										<span className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-medium">Active</span>
									</div>
									<p className="text-sm text-slate-600 dark:text-slate-400">
										<span className="text-2xl font-bold text-slate-900 dark:text-slate-100">$49</span>
										<span className="text-slate-400">/month</span>
									</p>
								</div>
								<div className="grid grid-cols-2 gap-4">
									<Input label="Card Number" defaultValue="•••• •••• •••• 4242" />
									<Input label="Expiry" defaultValue="12/2027" />
								</div>
								<div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
									<Button variant="outline" className="mr-3">Download Invoice</Button>
									<Button onClick={handleSave}>{saved ? <><Check className="w-4 h-4" /> Saved</> : <><Save className="w-4 h-4" /> Save Changes</>}</Button>
								</div>
							</div>
						</Card>
					)}

					{activeTab === 'team' && (
						<Card className="p-6">
							<h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-6">Team & Roles</h3>
							<div className="space-y-4">
								{[
									{ name: 'Admin User', email: 'admin@auralis.care', role: 'Owner', avatar: 'AU' },
									{ name: 'Sophia Martinez', email: 'sophia@auralis.care', role: 'Manager', avatar: 'SM' },
									{ name: 'James Chen', email: 'james@auralis.care', role: 'Staff', avatar: 'JC' },
								].map((member, i) => (
									<div key={i} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 dark:border-slate-800">
										<div className="flex items-center gap-3">
											<div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-xs font-bold text-blue-600 dark:text-blue-400">{member.avatar}</div>
											<div>
												<p className="text-sm font-medium text-slate-900 dark:text-slate-100">{member.name}</p>
												<p className="text-xs text-slate-400">{member.email}</p>
											</div>
										</div>
										<Select value={member.role.toLowerCase()} onValueChange={() => {}} options={[{ value: 'owner', label: 'Owner' }, { value: 'manager', label: 'Manager' }, { value: 'staff', label: 'Staff' }]} />
									</div>
								))}
								<Button variant="outline" className="w-full mt-2"><Users className="w-4 h-4" /> Invite Team Member</Button>
							</div>
						</Card>
					)}

					{activeTab === 'security' && (
						<Card className="p-6">
							<h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-6">Security</h3>
							<div className="space-y-4">
								<div>
									<p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Change Password</p>
									<div className="space-y-3">
										<Input label="Current Password" type="password" placeholder="••••••••" />
										<Input label="New Password" type="password" placeholder="••••••••" />
										<Input label="Confirm Password" type="password" placeholder="••••••••" />
									</div>
								</div>
								<div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
									<Button onClick={handleSave}>{saved ? <><Check className="w-4 h-4" /> Saved</> : <><Save className="w-4 h-4" /> Update Password</>}</Button>
								</div>
							</div>
						</Card>
					)}

					{activeTab === 'integrations' && (
						<Card className="p-6">
							<h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-6">Integrations</h3>
							<div className="space-y-3">
								{[
									{ name: 'Google Calendar', desc: 'Sync appointments with Google Calendar', connected: true },
									{ name: 'Stripe Payments', desc: 'Accept online payments via Stripe', connected: true },
									{ name: 'Slack', desc: 'Get notifications in your Slack workspace', connected: false },
									{ name: 'Zapier', desc: 'Connect Auralis with 3000+ apps', connected: false },
									{ name: 'Google Analytics', desc: 'Track website and booking analytics', connected: true },
								].map((item, i) => (
									<div key={i} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 dark:border-slate-800">
										<div>
											<p className="text-sm font-medium text-slate-900 dark:text-slate-100">{item.name}</p>
											<p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
										</div>
										<Button variant={item.connected ? 'secondary' : 'outline'} size="sm">
											{item.connected ? 'Connected' : 'Connect'}
										</Button>
									</div>
								))}
							</div>
						</Card>
					)}
				</motion.div>
			</div>
		</motion.div>
	)
}
