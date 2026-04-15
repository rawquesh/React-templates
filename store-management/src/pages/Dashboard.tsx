import { useState } from 'react';
import { Link } from 'react-router';
import {
  ShoppingCart,
  DollarSign,
  Truck,
  Package,
  TrendingUp,
  AlertTriangle,
  Clock,
  ShoppingBag,
  RefreshCw,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { StatCard } from '../components/ui/StatCard';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { PageHeader } from '../components/ui/FilterBar';
import { RevenueChart, OrdersTrendChart, CategoryChart } from '../components/charts/RevenueChart';
import { orders } from '../data/orders';
import { products } from '../data/products';
import { analyticsData, recentActivity } from '../data/analytics';
import { themeConfig } from '../config/theme';

const timeRanges = [
  { label: 'Last 7 days', value: '7d' },
  { label: 'Last 30 days', value: '30d' },
  { label: 'Last 90 days', value: '90d' },
];

const { kpis, revenue, ordersByDay, salesByCategory } = analyticsData;
const recentOrders = orders.slice(0, 8);
const lowStockProducts = products.filter(p => p.stock <= p.lowStockThreshold && p.stock > 0);
const outOfStock = products.filter(p => p.stock === 0);

const activityIconMap: Record<string, { icon: typeof ShoppingCart; color: string }> = {
  order: { icon: ShoppingCart, color: 'text-[var(--color-primary)]' },
  stock: { icon: AlertTriangle, color: 'text-[var(--color-warning)]' },
  payment: { icon: DollarSign, color: 'text-[var(--color-success)]' },
  restock: { icon: Package, color: 'text-[var(--color-success)]' },
  coupon: { icon: TrendingUp, color: 'text-[var(--color-primary)]' },
  return: { icon: RefreshCw, color: 'text-[var(--color-warning)]' },
  customer: { icon: ShoppingBag, color: 'text-[var(--color-info)]' },
};

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState('30d');
  const [showTimeRange, setShowTimeRange] = useState(false);

  const lowStockItems = [...lowStockProducts, ...outOfStock].slice(0, 5);
  const topProducts = analyticsData.topProducts.slice(0, 5);

  const quickActions = [
    { icon: ShoppingCart, label: 'New Order', href: '/orders', color: 'bg-[var(--color-primary)]' },
    { icon: Package, label: 'Add Product', href: '/products', color: 'bg-[var(--color-info)]' },
    { icon: RefreshCw, label: 'Restock', href: '/inventory', color: 'bg-[var(--color-warning)]' },
    { icon: DollarSign, label: 'View Reports', href: '/reports', color: 'bg-[var(--color-success)]' },
  ];

  return (
    <div className="max-w-[1400px] mx-auto">
      <PageHeader
        title="Dashboard"
        description={`Welcome back — here's what's happening at ${themeConfig.store.name} today.`}
        actions={
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              icon={<Clock className="w-4 h-4" />}
              iconRight={<ChevronDown className="w-3.5 h-3.5" />}
              onClick={() => setShowTimeRange(!showTimeRange)}
            >
              {timeRanges.find((r) => r.value === timeRange)?.label}
            </Button>
            {showTimeRange && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowTimeRange(false)} />
                <div className="absolute right-0 top-full mt-1 z-50 bg-[var(--color-surface)] rounded-[var(--radius-lg)] shadow-lg border border-[var(--color-border)] py-1 min-w-[160px]">
                  {timeRanges.map((r) => (
                    <button
                      key={r.value}
                      onClick={() => { setTimeRange(r.value); setShowTimeRange(false); }}
                      className={`w-full text-left px-3 py-2 text-sm transition-colors cursor-pointer ${
                        timeRange === r.value
                          ? 'bg-[var(--color-primary)]/5 text-[var(--color-primary)] font-medium'
                          : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-neutral-50)]'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        }
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-6">
        <StatCard
          label="Total Revenue"
          value={`$${kpis.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 0 })}`}
          change={kpis.revenueChange}
          changeLabel="vs last period"
          icon={<DollarSign className="w-5 h-5" />}
          iconColor="text-[var(--color-primary)]"
        />
        <StatCard
          label="Total Orders"
          value={kpis.totalOrders.toLocaleString()}
          change={kpis.ordersChange}
          changeLabel="vs last period"
          icon={<ShoppingCart className="w-5 h-5" />}
          iconColor="text-[var(--color-info)]"
        />
        <StatCard
          label="Avg. Order Value"
          value={`$${kpis.averageOrderValue.toFixed(2)}`}
          change={kpis.aovChange}
          changeLabel="vs last period"
          icon={<TrendingUp className="w-5 h-5" />}
          iconColor="text-[var(--color-success)]"
        />
        <StatCard
          label="Pending Shipments"
          value={orders.filter((o) => o.status === 'pending' || o.status === 'processing').length}
          change={-5.2}
          changeLabel="vs last period"
          icon={<Truck className="w-5 h-5" />}
          iconColor="text-[var(--color-warning)]"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mt-6">
        <Card className="xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-[var(--color-text)]">Revenue Overview</h3>
              <p className="text-sm text-[var(--color-text-muted)] mt-0.5">Daily revenue for the last 30 days</p>
            </div>
            <Badge variant="success" dot>+{kpis.revenueChange}%</Badge>
          </div>
          <RevenueChart data={revenue} />
        </Card>

        <Card>
          <div className="mb-4">
            <h3 className="text-base font-semibold text-[var(--color-text)]">Sales by Category</h3>
            <p className="text-sm text-[var(--color-text-muted)] mt-0.5">Revenue breakdown</p>
          </div>
          <CategoryChart data={salesByCategory} />
        </Card>
      </div>

      {/* Orders Trend */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mt-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-[var(--color-text)]">Orders Trend</h3>
              <p className="text-sm text-[var(--color-text-muted)] mt-0.5">Daily order volume</p>
            </div>
            <Link
              to="/orders"
              className="text-xs font-medium text-[var(--color-primary)] hover:underline flex items-center gap-1"
            >
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <OrdersTrendChart data={ordersByDay} />
        </Card>

        {/* Inventory Alerts */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-[var(--color-text)]">Inventory Alerts</h3>
              <p className="text-sm text-[var(--color-text-muted)] mt-0.5">
                {lowStockItems.length} items need attention
              </p>
            </div>
            <Link
              to="/inventory"
              className="text-xs font-medium text-[var(--color-primary)] hover:underline flex items-center gap-1"
            >
              Manage <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {lowStockItems.map((product) => (
              <div key={product.id} className="flex items-center gap-3">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-10 h-10 rounded-[var(--radius)] object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[var(--color-text)] truncate">{product.name}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">{product.sku}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <Badge variant={product.stock === 0 ? 'danger' : 'warning'} size="sm">
                    {product.stock === 0 ? 'Out of stock' : `${product.stock} left`}
                  </Badge>
                  {product.stock > 0 && (
                    <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">
                      Reorder at {product.lowStockThreshold}+
                    </p>
                  )}
                </div>
              </div>
            ))}
            {lowStockItems.length === 0 && (
              <p className="text-sm text-[var(--color-text-muted)] text-center py-4">All stock levels are healthy</p>
            )}
          </div>
        </Card>
      </div>

      {/* Recent Orders & Activity Feed */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mt-6">
        {/* Recent Orders */}
        <div className="xl:col-span-2">
          <Card padding="none">
            <div className="px-5 py-4 border-b border-[var(--color-border)] flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-[var(--color-text)]">Recent Orders</h3>
                <p className="text-sm text-[var(--color-text-muted)] mt-0.5">Latest customer orders</p>
              </div>
              <Link to="/orders">
                <Button variant="ghost" size="sm" iconRight={<ArrowRight className="w-4 h-4" />}>
                  View all
                </Button>
              </Link>
            </div>
            <div className="divide-y divide-[var(--color-border)]">
              {recentOrders.map((order) => (
                <Link
                  key={order.id}
                  to={`/orders/${order.id}`}
                  className="flex items-center gap-4 px-5 py-3.5 hover:bg-[var(--color-neutral-50)] transition-colors"
                >
                  <Avatar src={order.customer.avatar} name={order.customer.name} size="sm" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-[var(--color-text)]">{order.customer.name}</span>
                      <span className="text-xs text-[var(--color-text-muted)]">{order.orderNumber}</span>
                    </div>
                    <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                      {new Date(order.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-semibold text-[var(--color-text)]">
                      ${order.total.toFixed(2)}
                    </p>
                    <Badge variant={order.status as 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'} size="sm" dot>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </Badge>
                  </div>
                </Link>
              ))}
            </div>
          </Card>
        </div>

        {/* Activity Feed */}
        <div>
          <Card>
            <div className="mb-4">
              <h3 className="text-base font-semibold text-[var(--color-text)]">Activity Feed</h3>
              <p className="text-sm text-[var(--color-text-muted)] mt-0.5">Recent store activity</p>
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity) => {
                const { icon: Icon, color } = activityIconMap[activity.type] || { icon: ShoppingCart, color: 'text-[var(--color-text-muted)]' };
                return (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full bg-[var(--color-neutral-100)] flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <Icon className={`w-4 h-4 ${color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[var(--color-text)] leading-snug">{activity.message}</p>
                      <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Quick Actions */}
          <Card className="mt-4">
            <h3 className="text-base font-semibold text-[var(--color-text)] mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              {quickActions.map((action) => (
                <Link key={action.label} to={action.href}>
                  <div className={`flex flex-col items-center gap-2 p-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] hover:border-[var(--color-border-hover)] hover:shadow-sm transition-all cursor-pointer text-center`}>
                    <div className={`w-9 h-9 rounded-full ${action.color} flex items-center justify-center`}>
                      <action.icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-xs font-medium text-[var(--color-text-secondary)]">{action.label}</span>
                  </div>
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Top Products */}
      <Card className="mt-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold text-[var(--color-text)]">Top Selling Products</h3>
            <p className="text-sm text-[var(--color-text-muted)] mt-0.5">Best performers this period</p>
          </div>
          <Link to="/products">
            <Button variant="ghost" size="sm" iconRight={<ArrowRight className="w-4 h-4" />}>
              View catalog
            </Button>
          </Link>
        </div>
        <div className="space-y-3">
          {topProducts.map((product, i) => (
            <div key={product.id} className="flex items-center gap-4">
              <span className="w-5 text-xs font-semibold text-[var(--color-text-muted)]">{i + 1}</span>
              <img
                src={product.image}
                alt={product.name}
                className="w-10 h-10 rounded-[var(--radius)] object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[var(--color-text)] truncate">{product.name}</p>
                <p className="text-xs text-[var(--color-text-muted)]">{product.sku}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-sm font-semibold text-[var(--color-text)]">${product.revenue.toLocaleString()}</p>
                <p className="text-xs text-[var(--color-text-muted)]">{product.sales} sold</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
