export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatTime(date: Date | string): string {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDateTime(date: Date | string): string {
  return new Date(date).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getStatusColor(status: string): string {
  const map: Record<string, string> = {
    new: 'info',
    confirmed: 'primary',
    preparing: 'warning',
    ready: 'success',
    served: 'primary',
    completed: 'success',
    cancelled: 'danger',
    pending: 'warning',
    paid: 'success',
    refunded: 'danger',
    failed: 'danger',
    available: 'success',
    occupied: 'warning',
    reserved: 'info',
    cleaning: 'muted',
    active: 'success',
    expired: 'danger',
    scheduled: 'info',
    draft: 'muted',
  };
  return map[status] || 'muted';
}
