import { cn } from '@/lib/utils'

interface BadgeProps {
	children: React.ReactNode
	variant?: 'default' | 'outline' | 'soft'
	className?: string
	status?: string
}

const statusMap: Record<string, { bg: string; text: string }> = {
	active:     { bg: 'var(--color-success-soft)',      text: 'var(--color-success)' },
	confirmed:  { bg: 'var(--color-primary-soft)',       text: 'var(--color-primary)' },
	pending:    { bg: 'var(--color-warning-soft)',        text: 'var(--color-warning)' },
	'checked-in': { bg: 'var(--color-info-soft)',        text: 'var(--color-info)' },
	completed:  { bg: 'var(--color-success-soft)',       text: 'var(--color-success)' },
	cancelled:  { bg: 'var(--color-danger-soft)',        text: 'var(--color-danger)' },
	'no-show':  { bg: 'var(--color-warning-soft)',       text: 'var(--color-warning)' },
	paid:       { bg: 'var(--color-success-soft)',       text: 'var(--color-success)' },
	overdue:    { bg: 'var(--color-danger-soft)',        text: 'var(--color-danger)' },
	inactive:   { bg: 'var(--color-bg-tertiary)',         text: 'var(--color-text-secondary)' },
	available:  { bg: 'var(--color-success-soft)',       text: 'var(--color-success)' },
	busy:       { bg: 'var(--color-warning-soft)',        text: 'var(--color-warning)' },
	away:       { bg: 'var(--color-bg-tertiary)',         text: 'var(--color-text-secondary)' },
	published:  { bg: 'var(--color-success-soft)',       text: 'var(--color-success)' },
	draft:      { bg: 'var(--color-bg-tertiary)',         text: 'var(--color-text-secondary)' },
	scheduled:  { bg: 'var(--color-primary-soft)',       text: 'var(--color-primary)' },
	promotion:  { bg: 'var(--color-info-soft)',           text: 'var(--color-info)' },
	news:       { bg: 'var(--color-info-soft)',            text: 'var(--color-info)' },
	notice:     { bg: 'var(--color-bg-tertiary)',          text: 'var(--color-text-secondary)' },
	VIP:        { bg: 'var(--color-primary-soft)',        text: 'var(--color-primary)' },
	Regular:    { bg: 'var(--color-primary-soft)',         text: 'var(--color-primary)' },
	New:        { bg: 'var(--color-success-soft)',        text: 'var(--color-success)' },
	'Follow-up': { bg: 'var(--color-warning-soft)',      text: 'var(--color-warning)' },
	Gold:       { bg: 'var(--color-warning-soft)',        text: 'var(--color-warning)' },
	Silver:     { bg: 'var(--color-bg-tertiary)',         text: 'var(--color-text-secondary)' },
	Platinum:   { bg: 'var(--color-primary-soft)',         text: 'var(--color-primary)' },
	Bronze:     { bg: 'var(--color-warning-soft)',        text: 'var(--color-warning)' },
}

export function Badge({ children, variant = 'default', className, status }: BadgeProps) {
	const base = 'inline-flex items-center gap-1 rounded-full font-medium'
	const variants = {
		default: 'px-2.5 py-0.5 text-[11px]',
		outline: 'px-2.5 py-0.5 text-[11px]',
		soft: 'px-2 py-0.5 text-[10px]',
	}
	const statusColor = status ? statusMap[status] : null
	const hasOutline = variant === 'outline'

	const inlineStyle = statusColor
		? {
				backgroundColor: hasOutline ? 'transparent' : statusColor.bg,
				color: statusColor.text,
				border: hasOutline ? `1px solid ${statusColor.text}` : undefined,
			}
		: { backgroundColor: 'var(--color-bg-tertiary)', color: 'var(--color-text-secondary)' }

	return (
		<span className={cn(base, variants[variant], className)} style={inlineStyle} data-status={status}>
			{children}
		</span>
	)
}
