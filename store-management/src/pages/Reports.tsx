import { useState } from 'react';
import {
  Download,
  TrendingUp,
  ShoppingCart,
  DollarSign,
  ArrowUpRight,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { StatCard } from '../components/ui/StatCard';
import { PageHeader } from '../components/ui/FilterBar';
import { RevenueChart, ChannelChart } from '../components/charts/RevenueChart';
import { analyticsData } from '../data/analytics';
import { useToast } from '../components/ui/Toast';
import { exportToCSV } from '../utils/export';

const dateRanges = [
  { label: 'Today', value: 'today' },
  { label: 'Last 7 days', value: '7d' },
  { label: 'Last 30 days', value: '30d' },
  { label: 'Last 90 days', value: '90d' },
  { label: 'This year', value: 'year' },
];

export default function Reports() {
  const { toast } = useToast();
  const [dateRange, setDateRange] = useState('30d');
  const { kpis, revenue, salesByCategory, topProducts, ordersByChannel, inventoryTurnover, refundRate } = analyticsData;

  const handleExportPDF = () => {
    toast('PDF report generation would require a server-side or third-party library (e.g., jsPDF, react-pdf) — demo mode', 'info');
  };

  const handleExportCSV = () => {
    const rows = topProducts.map((p) => ({
      name: p.name,
      sku: p.sku,
      sales: p.sales,
      revenue: p.revenue,
    }));
    exportToCSV(rows, [
      { key: 'name' as keyof typeof rows[0], header: 'Product' },
      { key: 'sku' as keyof typeof rows[0], header: 'SKU' },
      { key: 'sales' as keyof typeof rows[0], header: 'Units Sold' },
      { key: 'revenue' as keyof typeof rows[0], header: 'Revenue' },
    ], 'reports-top-products');
    toast('Report exported as CSV');
  };

  const handleTopProductsExport = () => {
    const rows = topProducts.map((p) => ({
      name: p.name,
      sku: p.sku,
      sales: p.sales,
      revenue: p.revenue,
    }));
    exportToCSV(rows, [
      { key: 'name' as keyof typeof rows[0], header: 'Product' },
      { key: 'sku' as keyof typeof rows[0], header: 'SKU' },
      { key: 'sales' as keyof typeof rows[0], header: 'Units Sold' },
      { key: 'revenue' as keyof typeof rows[0], header: 'Revenue' },
    ], 'top-products');
    toast('Top products exported as CSV');
  };

  return (
    <div className="max-w-[1400px] mx-auto">
      <PageHeader
        title="Reports & Analytics"
        description="Business performance insights and metrics"
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" icon={<Download className="w-4 h-4" />} onClick={handleExportPDF}>
              Export PDF
            </Button>
            <Button variant="outline" size="sm" icon={<Download className="w-4 h-4" />} onClick={handleExportCSV}>
              Export CSV
            </Button>
          </div>
        }
      />

      {/* Date Range Selector */}
      <Card className="mt-6" padding="sm">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-medium text-[var(--color-text-secondary)]">Period:</span>
          {dateRanges.map((range) => (
            <button
              key={range.value}
              onClick={() => setDateRange(range.value)}
              className={`px-3 py-1.5 rounded-[var(--radius-full)] text-sm font-medium transition-colors cursor-pointer ${
                dateRange === range.value
                  ? 'bg-[var(--color-primary)] text-white'
                  : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-neutral-100)]'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </Card>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-6">
        <StatCard
          label="Total Revenue"
          value={`$${kpis.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 0 })}`}
          change={kpis.revenueChange}
          changeLabel="vs prev. period"
          icon={<DollarSign className="w-5 h-5" />}
          iconColor="text-[var(--color-primary)]"
        />
        <StatCard
          label="Total Orders"
          value={kpis.totalOrders.toLocaleString()}
          change={kpis.ordersChange}
          changeLabel="vs prev. period"
          icon={<ShoppingCart className="w-5 h-5" />}
          iconColor="text-[var(--color-info)]"
        />
        <StatCard
          label="Conversion Rate"
          value={`${kpis.conversionRate}%`}
          change={kpis.conversionChange}
          changeLabel="vs prev. period"
          icon={<TrendingUp className="w-5 h-5" />}
          iconColor="text-[var(--color-success)]"
        />
        <StatCard
          label="Avg. Order Value"
          value={`$${kpis.averageOrderValue.toFixed(2)}`}
          change={kpis.aovChange}
          changeLabel="vs prev. period"
          icon={<ArrowUpRight className="w-5 h-5" />}
          iconColor="text-[var(--color-warning)]"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mt-6">
        <Card className="xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-[var(--color-text)]">Revenue Over Time</h3>
              <p className="text-sm text-[var(--color-text-muted)] mt-0.5">Daily revenue trend</p>
            </div>
            <Badge variant="success" dot>+{kpis.revenueChange}%</Badge>
          </div>
          <RevenueChart data={revenue} />
        </Card>

        <Card>
          <div className="mb-4">
            <h3 className="text-base font-semibold text-[var(--color-text)]">Sales by Channel</h3>
            <p className="text-sm text-[var(--color-text-muted)] mt-0.5">Revenue by acquisition source</p>
          </div>
          <ChannelChart data={ordersByChannel} />
        </Card>
      </div>

      {/* Sales by Category */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mt-6">
        <Card>
          <h3 className="text-base font-semibold text-[var(--color-text)] mb-4">Sales by Category</h3>
          <div className="space-y-3">
            {salesByCategory.map((cat) => {
              const maxAmount = Math.max(...salesByCategory.map((c) => c.amount));
              const pct = (cat.amount / maxAmount) * 100;
              return (
                <div key={cat.category}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-[var(--color-text)]">{cat.category}</span>
                    <div className="text-right">
                      <span className="text-sm font-semibold text-[var(--color-text)]">${cat.amount.toLocaleString('en-US', { minimumFractionDigits: 0 })}</span>
                      <span className="text-xs text-[var(--color-text-muted)] ml-2">{cat.orders} orders</span>
                    </div>
                  </div>
                  <div className="h-2 bg-[var(--color-neutral-100)] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[var(--color-primary)] transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Refund & Inventory */}
        <div className="space-y-4">
          <Card>
            <h3 className="text-base font-semibold text-[var(--color-text)] mb-4">Refund Rate</h3>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full border-8 border-[var(--color-neutral-100)] flex items-center justify-center">
                <span className={`text-lg font-bold ${refundRate.rate > 5 ? 'text-[var(--color-danger)]' : 'text-[var(--color-success)]'}`}>
                  {refundRate.rate}%
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-[var(--color-text)]">{refundRate.period}</p>
                <p className="text-2xl font-bold text-[var(--color-text)] mt-1">
                  ${refundRate.amount.toLocaleString()}
                </p>
                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Total refunds</p>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-base font-semibold text-[var(--color-text)] mb-4">Inventory Turnover</h3>
            <div className="space-y-3">
              {inventoryTurnover.map((item) => (
                <div key={item.category} className="flex items-center justify-between">
                  <span className="text-sm text-[var(--color-text-secondary)]">{item.category}</span>
                  <div className="flex items-center gap-4 text-right">
                    <div>
                      <span className="text-sm font-semibold text-[var(--color-text)]">{item.turnoverRate}x</span>
                      <span className="text-xs text-[var(--color-text-muted)] ml-1">turnover</span>
                    </div>
                    <div className="w-24">
                      <span className="text-xs text-[var(--color-text-muted)]">{item.daysToSell} days avg</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Top Products */}
      <Card className="mt-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold text-[var(--color-text)]">Top Products by Revenue</h3>
            <p className="text-sm text-[var(--color-text-muted)] mt-0.5">Best performers in this period</p>
          </div>
          <Button variant="outline" size="sm" icon={<Download className="w-4 h-4" />} onClick={handleTopProductsExport}>
            Export
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                <th className="text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider pb-3">#</th>
                <th className="text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider pb-3">Product</th>
                <th className="text-right text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider pb-3">SKU</th>
                <th className="text-right text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider pb-3">Units Sold</th>
                <th className="text-right text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider pb-3">Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {topProducts.map((product, i) => (
                <tr key={product.id} className="hover:bg-[var(--color-neutral-50)]">
                  <td className="py-3 pr-4">
                    <span className="text-sm font-semibold text-[var(--color-text-muted)]">{i + 1}</span>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <img src={product.image} alt={product.name} className="w-8 h-8 rounded-[var(--radius)] object-cover" />
                      <span className="text-sm font-medium text-[var(--color-text)]">{product.name}</span>
                    </div>
                  </td>
                  <td className="py-3 text-right">
                    <span className="text-xs font-mono text-[var(--color-text-muted)]">{product.sku}</span>
                  </td>
                  <td className="py-3 text-right">
                    <span className="text-sm font-medium text-[var(--color-text)]">{product.sales}</span>
                  </td>
                  <td className="py-3 text-right">
                    <span className="text-sm font-semibold text-[var(--color-text)]">
                      ${product.revenue.toLocaleString()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
