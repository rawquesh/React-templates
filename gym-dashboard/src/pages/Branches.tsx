import { motion } from 'framer-motion';
import {
  Building2, Users, Clock, DollarSign, MapPin,
  MoreHorizontal, ExternalLink, TrendingUp
} from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import { Card, Badge, Button, Progress, useToast } from '@/components/ui';
import { branches } from '@/data/mockData';

const statusConfig = {
  open: { variant: 'success' as const, label: 'Open' },
  closed: { variant: 'danger' as const, label: 'Closed' },
  renovating: { variant: 'warning' as const, label: 'Renovating' },
};

const Branches = () => {
  const { toast } = useToast();
  const totalMembers = branches.reduce((s, b) => s + b.memberCount, 0);
  const totalRevenue = branches.reduce((s, b) => s + b.monthlyRevenue, 0);
  const avgOccupancy = Math.round(branches.reduce((s, b) => s + b.occupancyRate, 0) / branches.length);

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Total Branches', value: branches.length, icon: Building2, color: 'bg-blue-500' },
          { label: 'Total Members', value: totalMembers.toLocaleString(), icon: Users, color: 'bg-emerald-500' },
          { label: 'Avg Occupancy', value: `${avgOccupancy}%`, icon: TrendingUp, color: 'bg-violet-500' },
          { label: 'Combined Revenue', value: formatCurrency(totalRevenue), icon: DollarSign, color: 'bg-amber-500' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="p-4 flex items-center gap-3">
              <div className={cn('p-2.5 rounded-xl', s.color)}>
                <s.icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-text-muted">{s.label}</p>
                <p className="text-lg font-bold text-text-primary tab-numeric">{s.value}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Branch cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {branches.map((branch, i) => {
          return (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card hover className="p-5">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                      <Building2 className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-text-primary">{branch.name}</h3>
                      <Badge variant={statusConfig[branch.status].variant} size="sm" className="mt-1">
                        {statusConfig[branch.status].label}
                      </Badge>
                    </div>
                  </div>
                  <button className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-gray-100 transition-colors" onClick={() => toast({ type: 'info', title: 'Branch options', message: 'Opening branch management options...' })}>
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>

                {/* Address */}
                <div className="mt-3 flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 text-text-muted mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-text-secondary">{branch.address}</p>
                </div>

                {/* Stats */}
                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="bg-gray-50 rounded-lg p-3 text-center">
                    <p className="text-lg font-bold text-text-primary tab-numeric">{branch.memberCount}</p>
                    <p className="text-xs text-text-muted">Members</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 text-center">
                    <p className="text-lg font-bold text-text-primary tab-numeric">{branch.trainerCount}</p>
                    <p className="text-xs text-text-muted">Trainers</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 text-center">
                    <p className="text-lg font-bold text-text-primary tab-numeric">{branch.classCount}</p>
                    <p className="text-xs text-text-muted">Classes</p>
                  </div>
                </div>

                {/* Revenue & occupancy */}
                <div className="mt-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-text-muted">Monthly Revenue</span>
                    <span className="text-sm font-semibold text-text-primary tab-numeric">{formatCurrency(branch.monthlyRevenue)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-text-muted">Occupancy</span>
                    <span className="text-sm font-medium text-text-primary">{branch.occupancyRate}%</span>
                  </div>
                  <Progress value={branch.occupancyRate} size="sm" variant={branch.occupancyRate > 70 ? 'success' : branch.occupancyRate > 40 ? 'warning' : 'danger'} />
                </div>

                {/* Hours */}
                <div className="mt-3 flex items-center gap-2 text-xs text-text-muted">
                  <Clock className="h-3 w-3" />
                  {branch.openTime} – {branch.closeTime}
                  <span className="mx-1">·</span>
                  <span className="font-medium text-text-secondary">{branch.managerName}</span>
                </div>

                {/* Features */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {branch.features.slice(0, 4).map((f) => (
                    <span key={f} className="px-2 py-0.5 rounded-md text-xs bg-gray-100 text-text-secondary">
                      {f}
                    </span>
                  ))}
                  {branch.features.length > 4 && (
                    <span className="px-2 py-0.5 rounded-md text-xs bg-gray-100 text-text-muted">
                      +{branch.features.length - 4} more
                    </span>
                  )}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Map placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card padding="none">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-text-primary">Branch Locations</h3>
            <p className="text-xs text-text-muted">Geographic distribution across the Bay Area</p>
          </div>
          <div className="h-80 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
            <div className="text-center">
              <div className="h-16 w-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mx-auto mb-3">
                <MapPin className="h-8 w-8 text-primary-400" />
              </div>
              <p className="text-sm font-medium text-text-primary">San Francisco Bay Area</p>
              <p className="text-xs text-text-muted mt-1">4 branches across SF, Marina, SoMa & Palo Alto</p>
              <Button variant="outline" size="sm" className="mt-3" onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branches[0]?.address || 'San Francisco Bay Area')}`, '_blank')}>
                <ExternalLink className="h-3.5 w-3.5" />
                Open in Maps
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export { Branches };
