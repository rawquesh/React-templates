import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Crown, Zap, Building, Plus, Users } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import { Card, Button, Modal } from '@/components/ui';
import { plans } from '@/data/mockData';

const planIcons: Record<string, React.ReactNode> = {
  plan_001: <Users className="h-5 w-5" />,
  plan_002: <Star className="h-5 w-5" />,
  plan_003: <Crown className="h-5 w-5" />,
  plan_004: <Zap className="h-5 w-5" />,
  plan_005: <Building className="h-5 w-5" />,
};

const MembershipPlans = () => {
  const [showAddModal, setShowAddModal] = useState(false);

  const totalMembers = plans.reduce((sum, p) => sum + p.memberCount, 0);
  const avgPrice = Math.round(plans.reduce((sum, p) => sum + p.price, 0) / plans.length);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total Plans', value: plans.length },
          { label: 'Total Members', value: totalMembers.toLocaleString() },
          { label: 'Avg Price', value: formatCurrency(avgPrice) },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="p-4 text-center">
              <p className="text-xs text-text-muted mb-1">{s.label}</p>
              <p className="text-2xl font-bold text-text-primary tab-numeric">{s.value}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Plan cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card
              hover
              className={cn(
                'p-5 relative overflow-hidden transition-all',
                plan.isPopular && 'ring-2 ring-primary-400'
              )}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-0 bg-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-bl-lg">
                  Most Popular
                </div>
              )}

              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="h-12 w-12 rounded-xl flex items-center justify-center text-white"
                    style={{ backgroundColor: plan.color }}
                  >
                    {planIcons[plan.id]}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-text-primary">{plan.name}</h3>
                    <p className="text-xs text-text-muted">{plan.memberCount} members</p>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-text-primary tab-numeric">{formatCurrency(plan.price)}</span>
                  <span className="text-sm text-text-muted">/{plan.billingCycle === 'monthly' ? 'mo' : plan.billingCycle === 'quarterly' ? 'qtr' : 'yr'}</span>
                </div>
              </div>

              <p className="text-sm text-text-secondary mt-2">{plan.description}</p>

              <div className="mt-4 space-y-1.5">
                {plan.features.slice(0, 5).map((feature, fi) => (
                  <div key={fi} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
                    <span className="text-xs text-text-secondary">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-2">
                <div className="flex-1 bg-gray-100 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${Math.round((plan.memberCount / Math.max(...plans.map(p => p.memberCount))) * 100)}%`,
                      backgroundColor: plan.color,
                    }}
                  />
                </div>
                <span className="text-xs text-text-muted tab-numeric">{plan.memberCount}</span>
              </div>
              <p className="text-xs text-text-muted mt-1">subscribers</p>
            </Card>
          </motion.div>
        ))}

        {/* Add new plan card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card
            hover
            className="p-5 h-full flex flex-col items-center justify-center min-h-[320px] border-dashed border-2 border-gray-200 bg-gray-50/50 cursor-pointer"
            onClick={() => setShowAddModal(true)}
          >
            <div className="h-12 w-12 rounded-xl bg-gray-100 flex items-center justify-center mb-3">
              <Plus className="h-5 w-5 text-text-muted" />
            </div>
            <p className="text-sm font-medium text-text-primary">Add New Plan</p>
            <p className="text-xs text-text-muted mt-1">Create a custom membership tier</p>
          </Card>
        </motion.div>
      </div>

      {/* Plan comparison */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card padding="none">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-text-primary">Plan Comparison</h3>
            <p className="text-xs text-text-muted mt-0.5">Feature comparison across all membership tiers</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wide px-4 py-3">Feature</th>
                  {plans.map(p => (
                    <th key={p.id} className="text-center px-4 py-3">
                      <div className="flex flex-col items-center gap-1">
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: p.color }}
                        />
                        <span className="text-xs font-semibold text-text-primary">{p.name}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { label: 'Monthly Price', key: 'price' },
                  { label: 'Group Classes', key: 'classes' },
                  { label: 'Personal Trainer', key: 'trainer' },
                  { label: 'Sauna Access', key: 'sauna' },
                  { label: 'Priority Booking', key: 'priority' },
                  { label: 'Nutrition App', key: 'nutrition' },
                  { label: 'Body Composition', key: 'body' },
                  { label: 'Recovery Zone', key: 'recovery' },
                ].map((row, ri) => (
                  <tr key={row.label} className={ri % 2 === 0 ? 'bg-gray-50/30' : ''}>
                    <td className="px-4 py-2.5">
                      <span className="text-sm text-text-secondary">{row.label}</span>
                    </td>
                    {plans.map(p => (
                      <td key={p.id} className="px-4 py-2.5 text-center">
                        {row.key === 'price' ? (
                          <span className="text-sm font-semibold text-text-primary tab-numeric">{formatCurrency(p.price)}</span>
                        ) : row.key === 'classes' ? (
                          <span className="text-sm text-text-primary">{p.maxClasses === 999 ? 'Unlimited' : p.maxClasses}</span>
                        ) : row.key === 'trainer' ? (
                          p.maxTrainers > 0 ? (
                            <Check className="h-4 w-4 text-emerald-500 mx-auto" />
                          ) : (
                            <span className="text-text-muted">—</span>
                          )
                        ) : ['sauna', 'priority', 'nutrition', 'body', 'recovery'].includes(row.key) ? (
                          <span className="text-text-muted">—</span>
                        ) : null}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>

      {/* Add Plan Modal */}
      <Modal
        open={showAddModal}
        onOpenChange={setShowAddModal}
        title="Create New Plan"
        description="Set up a new membership tier for your gym"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">Plan Name</label>
            <input type="text" className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400" placeholder="e.g., VIP Elite" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Monthly Price ($)</label>
              <input type="number" className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400" placeholder="99" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Billing Cycle</label>
              <select className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400 bg-white">
                <option>Monthly</option>
                <option>Quarterly</option>
                <option>Annually</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">Description</label>
            <textarea className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400 resize-none" rows={2} placeholder="Brief description of this plan" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button variant="primary">Create Plan</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export { MembershipPlans };
