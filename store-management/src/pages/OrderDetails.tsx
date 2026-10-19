import { useState } from 'react';
import { useParams, Link } from 'react-router';
import {
  Printer,
  Download,
  Package,
  Truck,
  MapPin,
  CreditCard,
  CheckCircle,
  Circle,
  XCircle,
  MessageSquare,
  RefreshCw,
  Phone,
  Mail,
  Hash,
  Calendar,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Card } from '../components/ui/Card';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Modal } from '../components/ui/Modal';
import { Select } from '../components/ui/Input';
import { orders, type Order, type TimelineEvent } from '../data/orders';
import { useToast } from '../components/ui/Toast';

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit',
  });
}

const paymentMethodLabels: Record<string, string> = {
  card: 'Credit / Debit Card',
  paypal: 'PayPal',
  bank: 'Bank Transfer',
  cod: 'Cash on Delivery',
};

function getTimelineIcon(type: TimelineEvent['type']) {
  switch (type) {
    case 'created': return <Circle className="w-4 h-4" />;
    case 'paid': return <CreditCard className="w-4 h-4" />;
    case 'processing': return <Package className="w-4 h-4" />;
    case 'shipped': return <Truck className="w-4 h-4" />;
    case 'delivered': return <CheckCircle className="w-4 h-4" />;
    case 'cancelled': return <XCircle className="w-4 h-4" />;
    case 'refunded': return <RefreshCw className="w-4 h-4" />;
    case 'note': return <MessageSquare className="w-4 h-4" />;
    default: return <Circle className="w-4 h-4" />;
  }
}


function getShipmentProgress(status: Order['status']) {
  const steps = [
    { step: 1, label: 'Order Placed' },
    { step: 2, label: 'Payment Confirmed' },
    { step: 3, label: 'Processing' },
    { step: 4, label: 'Shipped' },
    { step: 5, label: 'Delivered' },
  ];
  const statusStep: Record<string, number> = {
    pending: 1, processing: 3, shipped: 4, delivered: 5, cancelled: 0,
  };
  return steps.map((s) => ({
    ...s,
    active: (statusStep[status] ?? 0) >= s.step,
  }));
}

export default function OrderDetails() {
  const { toast } = useToast();
  const { orderId } = useParams<{ orderId: string }>();
  const order = orders.find((o) => o.id === orderId || o.orderNumber === orderId);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [newStatus, setNewStatus] = useState<Order['status']>('pending');

  const handlePrint = () => {
    toast('Preparing print view...', 'info');
    window.print();
  };

  const handleInvoice = () => {
    toast('Generating invoice PDF...', 'info');
  };

  const handleUpdateStatus = () => {
    toast(`Order ${order?.orderNumber} status updated to "${newStatus}"`);
    setShowStatusModal(false);
  };

  const handleTrackShipment = () => {
    if (order?.trackingNumber) {
      toast(`Opening tracking for ${order.trackingNumber}`, 'info');
    }
  };

  const handleAddNote = () => {
    toast('Note added to order');
  };

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <p className="text-lg font-medium text-[var(--color-text)]">Order not found</p>
        <p className="text-sm text-[var(--color-text-muted)] mt-2">The order you're looking for doesn't exist.</p>
        <Link to="/orders">
          <Button variant="outline" className="mt-4">Back to Orders</Button>
        </Link>
      </div>
    );
  }

  const shipmentSteps = getShipmentProgress(order.status);

  return (
    <div className="max-w-[1200px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <Breadcrumbs items={[{ label: 'Orders', href: '/orders' }, { label: order.orderNumber }]} />
          <div className="flex items-center gap-3 mt-2">
            <h1 className="text-2xl font-bold text-[var(--color-text)]">{order.orderNumber}</h1>
            <Badge variant={order.status as 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'} size="lg" dot>
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </Badge>
          </div>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            Placed on {formatDate(order.date)}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <Button variant="outline" size="sm" icon={<Printer className="w-4 h-4" />} onClick={handlePrint}>
            Print
          </Button>
          <Button variant="outline" size="sm" icon={<Download className="w-4 h-4" />} onClick={handleInvoice}>
            Invoice
          </Button>
          <Button size="sm" onClick={() => { setNewStatus(order.status); setShowStatusModal(true); }}>Update Status</Button>
        </div>
      </div>

      {/* Shipment Progress */}
      {order.status !== 'cancelled' && (
        <Card className="mb-6">
          <h2 className="text-base font-semibold text-[var(--color-text)] mb-5">Shipment Progress</h2>
          <div className="flex items-center">
            {shipmentSteps.map((s, i) => (
              <div key={s.step} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-colors ${
                    s.active
                      ? 'bg-[var(--color-primary)] border-[var(--color-primary)] text-white'
                      : 'bg-white border-[var(--color-border)] text-[var(--color-text-muted)]'
                  }`}>
                    {getTimelineIcon(
                      s.step === 1 ? 'created' :
                      s.step === 2 ? 'paid' :
                      s.step === 3 ? 'processing' :
                      s.step === 4 ? 'shipped' :
                      'delivered'
                    )}
                  </div>
                  <span className={`text-xs font-medium mt-2 text-center ${
                    s.active ? 'text-[var(--color-text)]' : 'text-[var(--color-text-muted)]'
                  }`}>
                    {s.label}
                  </span>
                </div>
                {i < shipmentSteps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 mb-6 transition-colors ${
                    shipmentSteps[i + 1]?.active ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-border)]'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="xl:col-span-2 space-y-6">
          {/* Order Items */}
          <Card>
            <h2 className="text-base font-semibold text-[var(--color-text)] mb-4">Order Items</h2>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 py-3 border-b border-[var(--color-border)] last:border-0 last:pb-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-[var(--radius)] object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[var(--color-text)]">{item.name}</p>
                    <p className="text-xs text-[var(--color-text-muted)] mt-0.5">SKU: {item.sku}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-medium text-[var(--color-text)]">${item.total.toFixed(2)}</p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      ${item.price.toFixed(2)} × {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="mt-5 pt-5 border-t border-[var(--color-border)] space-y-2">
              {[
                { label: 'Subtotal', value: `$${order.subtotal.toFixed(2)}` },
                { label: 'Shipping', value: order.shipping === 0 ? 'Free' : `$${order.shipping.toFixed(2)}` },
                { label: 'Tax', value: `$${order.tax.toFixed(2)}` },
                order.discount > 0 && { label: 'Discount', value: `-$${order.discount.toFixed(2)}`, color: 'text-[var(--color-success)]' },
              ].filter(Boolean).map((row: any) => (
                <div key={row.label} className="flex items-center justify-between text-sm">
                  <span className="text-[var(--color-text-secondary)]">{row.label}</span>
                  <span className={`font-medium ${row.color || 'text-[var(--color-text)]'}`}>{row.value}</span>
                </div>
              ))}
              <div className="flex items-center justify-between pt-2 border-t border-[var(--color-border)]">
                <span className="text-base font-semibold text-[var(--color-text)]">Total</span>
                <span className="text-lg font-bold text-[var(--color-text)]">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </Card>

          {/* Timeline */}
          <Card>
            <h2 className="text-base font-semibold text-[var(--color-text)] mb-4">Order Timeline</h2>
            <div className="relative">
              {order.timeline.map((event, i) => (
                <div key={event.id} className="flex gap-4 pb-6 last:pb-0">
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    i === 0 ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' : 'bg-[var(--color-neutral-100)] text-[var(--color-text-muted)]'
                  }`}>
                    {getTimelineIcon(event.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-medium text-[var(--color-text)]">{event.label}</p>
                      {i === 0 && (
                        <Badge variant="primary" size="sm">Latest</Badge>
                      )}
                    </div>
                    {event.description && (
                      <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{event.description}</p>
                    )}
                    <p className="text-xs text-[var(--color-text-muted)] mt-1">
                      {formatDate(event.timestamp)}
                      {event.user && ` · ${event.user}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Notes */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-[var(--color-text)]">Order Notes</h2>
              <Button variant="ghost" size="sm" icon={<MessageSquare className="w-4 h-4" />} onClick={handleAddNote}>
                Add Note
              </Button>
            </div>
            {order.notes ? (
              <p className="text-sm text-[var(--color-text-secondary)]">{order.notes}</p>
            ) : (
              <p className="text-sm text-[var(--color-text-muted)] italic">No notes added to this order.</p>
            )}
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Customer Info */}
          <Card>
            <h2 className="text-base font-semibold text-[var(--color-text)] mb-4">Customer</h2>
            <div className="flex items-center gap-3">
              <Avatar src={order.customer.avatar} name={order.customer.name} size="lg" />
              <div className="min-w-0">
                <p className="font-medium text-[var(--color-text)]">{order.customer.name}</p>
                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{order.customer.email}</p>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <a href={`mailto:${order.customer.email}`} className="flex items-center gap-2 text-sm text-[var(--color-primary)] hover:underline">
                <Mail className="w-4 h-4" />
                Send Email
              </a>
            </div>
          </Card>

          {/* Shipping Address */}
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-4 h-4 text-[var(--color-text-muted)]" />
              <h2 className="text-base font-semibold text-[var(--color-text)]">Shipping Address</h2>
            </div>
            <div className="text-sm text-[var(--color-text-secondary)] space-y-1">
              <p className="font-medium text-[var(--color-text)]">{order.shippingAddress.name}</p>
              <p>{order.shippingAddress.line1}</p>
              {order.shippingAddress.line2 && <p>{order.shippingAddress.line2}</p>}
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
              <p>{order.shippingAddress.country}</p>
              {order.shippingAddress.phone && (
                <p className="mt-2 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" />
                  {order.shippingAddress.phone}
                </p>
              )}
            </div>
          </Card>

          {/* Payment Details */}
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <CreditCard className="w-4 h-4 text-[var(--color-text-muted)]" />
              <h2 className="text-base font-semibold text-[var(--color-text)]">Payment</h2>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">Method</span>
                <span className="text-sm font-medium text-[var(--color-text)]">{paymentMethodLabels[order.paymentMethod]}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">Status</span>
                <Badge variant={order.paymentStatus as 'paid' | 'pending' | 'refunded' | 'failed'} size="sm" dot>
                  {order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
                </Badge>
              </div>
              {order.trackingNumber && (
                <div className="pt-3 border-t border-[var(--color-border)]">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--color-text-secondary)]">Tracking</span>
                  </div>
                  <p className="text-xs font-mono text-[var(--color-text-muted)] mt-1 break-all">
                    {order.trackingNumber}
                  </p>
                  <Button variant="outline" size="sm" className="mt-2 w-full" icon={<Truck className="w-4 h-4" />} onClick={handleTrackShipment}>
                    Track Shipment
                  </Button>
                </div>
              )}
            </div>
          </Card>

          {/* Quick Info */}
          <Card>
            <h2 className="text-base font-semibold text-[var(--color-text)] mb-4">Details</h2>
            <div className="space-y-3">
              {[
                { icon: Hash, label: 'Order ID', value: order.id },
                { icon: Calendar, label: 'Order Date', value: new Date(order.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) },
                { icon: Package, label: 'Items', value: `${order.items.reduce((s, i) => s + i.quantity, 0)} items` },
                { icon: CreditCard, label: 'Payment', value: `$${order.total.toFixed(2)}` },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-[var(--color-text-muted)] flex-shrink-0" />
                  <span className="text-sm text-[var(--color-text-secondary)] flex-1">{label}</span>
                  <span className="text-sm font-medium text-[var(--color-text)]">{value}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Update Status Modal */}
      <Modal
        open={showStatusModal}
        onClose={() => setShowStatusModal(false)}
        title="Update Order Status"
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowStatusModal(false)}>Cancel</Button>
            <Button onClick={handleUpdateStatus}>Update Status</Button>
          </>
        }
      >
        <div className="space-y-3">
          <Select label="New Status" value={newStatus} onChange={(e) => setNewStatus(e.target.value as Order['status'])}>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </Select>
        </div>
      </Modal>
    </div>
  );
}
