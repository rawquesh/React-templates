import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock, AlertTriangle, ChefHat, CheckCircle2, Flame,
  Pause, Play, Volume2
} from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { kitchenTickets } from '../data/mockData';

type TicketStatus = 'new' | 'preparing' | 'ready' | 'served';

const statusColumns: { key: TicketStatus; label: string; color: string }[] = [
  { key: 'new', label: 'New', color: '#06b6d4' },
  { key: 'preparing', label: 'Preparing', color: '#f59e0b' },
  { key: 'ready', label: 'Ready', color: '#10b981' },
  { key: 'served', label: 'Served', color: '#8b5cf6' },
];

export function Kitchen() {
  const [tickets, setTickets] = useState(kitchenTickets);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const advanceTicket = (ticketId: string) => {
    setTickets((prev) => prev.map((t) => {
      if (t.id === ticketId) {
        const nextStatus: Record<TicketStatus, TicketStatus> = {
          new: 'preparing',
          preparing: 'ready',
          ready: 'served',
          served: 'served',
        };
        return { ...t, status: nextStatus[t.status as TicketStatus] };
      }
      return t;
    }));
  };

  const TicketCard = ({ ticket }: { ticket: typeof kitchenTickets[number] }) => {
    const isUrgent = ticket.priority === 'urgent';
    const isHigh = ticket.priority === 'high';

    return (
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="rounded-xl border p-4 transition-all"
        style={{
          borderColor: isUrgent ? 'rgba(239,68,68,0.5)' : isHigh ? 'rgba(245,158,11,0.5)' : 'var(--color-border)',
          backgroundColor: isUrgent ? 'rgba(239,68,68,0.05)' : isHigh ? 'rgba(245,158,11,0.05)' : 'var(--color-surface)',
        }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold" style={{ color: 'var(--color-primary)' }}>{ticket.orderId}</span>
            {isUrgent && <span className="px-1.5 py-0.5 rounded text-[9px] font-bold animate-pulse" style={{ backgroundColor: 'rgba(239,68,68,0.2)', color: 'var(--color-danger)' }}>URGENT</span>}
            {isHigh && <span className="px-1.5 py-0.5 rounded text-[9px] font-bold" style={{ backgroundColor: 'rgba(245,158,11,0.2)', color: 'var(--color-warning)' }}>HIGH</span>}
          </div>
          <div className="flex items-center gap-1" style={{ color: 'var(--color-text-muted)' }}>
            <Clock size={11} />
            <span className="text-[10px] font-mono">{ticket.elapsed}m</span>
          </div>
        </div>

        <div className="space-y-2 mb-3">
          {ticket.items.map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="w-5 h-5 rounded text-[10px] font-bold flex items-center justify-center" style={{ backgroundColor: 'var(--color-primary-soft)', color: 'var(--color-primary)' }}>{item.qty}</span>
              <span className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>{item.name}</span>
              {item.status === 'ready' && (
                <CheckCircle2 size={12} style={{ color: 'var(--color-success)', marginLeft: 'auto' }} />
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <Badge variant="muted">{ticket.station} Station</Badge>
          {ticket.status !== 'served' && (
            <Button
              size="xs"
              variant={ticket.status === 'new' ? 'primary' : 'secondary'}
              onClick={() => advanceTicket(ticket.id)}
            >
              {ticket.status === 'new' ? 'Start' : ticket.status === 'preparing' ? 'Ready' : 'Serve'}
            </Button>
          )}
        </div>
      </motion.div>
    );
  };

  const prepLoad = tickets.filter((t) => t.status === 'preparing').length;
  const newCount = tickets.filter((t) => t.status === 'new').length;
  const readyCount = tickets.filter((t) => t.status === 'ready').length;

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>Kitchen Display</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>Live order queue & ticket management</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-glass border border-default p-0.5 gap-1">
            {[
              { label: `${newCount} New`, color: '#06b6d4' },
              { label: `${prepLoad} Prep`, color: '#f59e0b' },
              { label: `${readyCount} Ready`, color: '#10b981' },
            ].map((stat) => (
              <span key={stat.label} className="px-3 py-1 text-xs font-semibold" style={{ color: stat.color }}>
                {stat.label}
              </span>
            ))}
          </div>
          <Button
            size="sm"
            variant={soundEnabled ? 'primary' : 'secondary'}
            leftIcon={<Volume2 size={13} />}
            onClick={() => setSoundEnabled(!soundEnabled)}
          >
            Sound
          </Button>
          <Button
            size="sm"
            variant={isPaused ? 'primary' : 'secondary'}
            leftIcon={isPaused ? <Play size={13} /> : <Pause size={13} />}
            onClick={() => setIsPaused(!isPaused)}
          >
            {isPaused ? 'Resume' : 'Pause'}
          </Button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 min-h-0">
        {statusColumns.map((column) => {
          const columnTickets = tickets.filter((t) => t.status === column.key);
          return (
            <div key={column.key} className="flex flex-col min-h-0">
              <div className="flex items-center gap-2 p-3 rounded-t-xl border border-b-0" style={{ backgroundColor: 'var(--color-bg-glass)', borderColor: 'var(--color-border)' }}>
                <span style={{ color: column.color }}><Flame size={14} /></span>
                <span className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{column.label}</span>
                <span className="ml-auto w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold" style={{ backgroundColor: column.color + '20', color: column.color }}>
                  {columnTickets.length}
                </span>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-3 rounded-b-xl border border-t-0" style={{ borderColor: 'var(--color-border)', backgroundColor: 'rgba(0,0,0,0.02)' }}>
                <AnimatePresence mode="popLayout">
                  {columnTickets.map((ticket) => (
                    <TicketCard key={ticket.id} ticket={ticket} />
                  ))}
                </AnimatePresence>
                {columnTickets.length === 0 && (
                  <div className="text-center py-8 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    No tickets
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Alerts */}
      {newCount > 3 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 p-4 rounded-xl border"
          style={{ backgroundColor: 'rgba(245,158,11,0.08)', borderColor: 'rgba(245,158,11,0.2)' }}
        >
          <AlertTriangle size={16} style={{ color: 'var(--color-warning)' }} className="shrink-0" />
          <p className="text-sm font-medium" style={{ color: 'var(--color-warning)' }}>
            High order volume: {newCount} new tickets waiting. Consider alerting additional kitchen staff.
          </p>
          <Button size="xs" variant="secondary" className="ml-auto" style={{ borderColor: 'var(--color-warning)', color: 'var(--color-warning)' }}>
            Alert Team
          </Button>
        </motion.div>
      )}
    </div>
  );
}
