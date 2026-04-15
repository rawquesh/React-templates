import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import { themeConfig } from '../../config/theme';

const { colors } = themeConfig;

interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
  formatter?: (value: number) => string;
}

function ChartTooltip({ active, payload, label, formatter }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[var(--color-surface)] rounded-[var(--radius-lg)] border border-[var(--color-border)] shadow-lg px-3 py-2.5 text-sm">
      <p className="text-[var(--color-text-muted)] font-medium mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="font-semibold" style={{ color: p.color }}>
          {p.name}: {formatter ? formatter(p.value) : p.value}
        </p>
      ))}
    </div>
  );
}

function currencyFormatter(v: number) {
  return `$${v.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

interface RevenueChartProps {
  data: Array<{ date: string; amount: number }>;
  className?: string;
}

export function RevenueChart({ data, className = '' }: RevenueChartProps) {
  const formatted = data.map((d) => ({
    ...d,
    label: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  }));

  return (
    <ResponsiveContainer width="100%" height={280} className={className}>
      <AreaChart data={formatted} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
        <defs>
          <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={colors.primary.DEFAULT} stopOpacity={0.15} />
            <stop offset="95%" stopColor={colors.primary.DEFAULT} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 12, fill: colors.text.muted }}
          axisLine={false}
          tickLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          tick={{ fontSize: 12, fill: colors.text.muted }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `$${v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}`}
          width={52}
        />
        <Tooltip content={<ChartTooltip formatter={currencyFormatter} />} />
        <Area
          type="monotone"
          dataKey="amount"
          name="Revenue"
          stroke={colors.primary.DEFAULT}
          strokeWidth={2}
          fill="url(#revenueGradient)"
          dot={false}
          activeDot={{ r: 5, fill: colors.primary.DEFAULT, strokeWidth: 2, stroke: '#fff' }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

interface OrdersTrendChartProps {
  data: Array<{ date: string; orders: number }>;
  className?: string;
}

export function OrdersTrendChart({ data, className = '' }: OrdersTrendChartProps) {
  const formatted = data.map((d) => ({
    ...d,
    label: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  }));

  return (
    <ResponsiveContainer width="100%" height={280} className={className}>
      <BarChart data={formatted} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 12, fill: colors.text.muted }}
          axisLine={false}
          tickLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          tick={{ fontSize: 12, fill: colors.text.muted }}
          axisLine={false}
          tickLine={false}
          width={36}
        />
        <Tooltip content={<ChartTooltip />} />
        <Bar dataKey="orders" name="Orders" fill={colors.info.DEFAULT} radius={[4, 4, 0, 0]} maxBarSize={24} />
      </BarChart>
    </ResponsiveContainer>
  );
}

const CHART_COLORS = [
  colors.primary.DEFAULT,
  colors.info.DEFAULT,
  colors.success.DEFAULT,
  colors.warning.DEFAULT,
  colors.danger.DEFAULT,
];

interface CategoryChartProps {
  data: Array<{ category: string; amount: number; orders: number }>;
  className?: string;
}

export function CategoryChart({ data, className = '' }: CategoryChartProps) {
  return (
    <ResponsiveContainer width="100%" height={260} className={className}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={3}
          dataKey="amount"
          nameKey="category"
        >
          {data.map((_, i) => (
            <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]!} />
          ))}
        </Pie>
        <Tooltip
          content={<ChartTooltip formatter={currencyFormatter} />}
          formatter={(value) => [currencyFormatter(value as number), 'Revenue']}
        />
        <Legend
          layout="vertical"
          align="right"
          verticalAlign="middle"
          iconType="circle"
          iconSize={8}
          formatter={(value) => (
            <span className="text-xs text-[var(--color-text-secondary)]">{value}</span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

interface ChannelChartProps {
  data: Array<{ channel: string; orders: number; revenue: number }>;
  className?: string;
}

export function ChannelChart({ data, className = '' }: ChannelChartProps) {
  return (
    <ResponsiveContainer width="100%" height={260} className={className}>
      <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 60, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
        <XAxis
          type="number"
          tick={{ fontSize: 12, fill: colors.text.muted }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          type="category"
          dataKey="channel"
          tick={{ fontSize: 12, fill: colors.text.muted }}
          axisLine={false}
          tickLine={false}
          width={80}
        />
        <Tooltip content={<ChartTooltip formatter={currencyFormatter} />} />
        <Legend
          iconType="circle"
          iconSize={8}
          formatter={(value) => <span className="text-xs text-[var(--color-text-secondary)]">{value}</span>}
        />
        <Bar dataKey="revenue" name="Revenue" fill={colors.primary.DEFAULT} radius={[0, 4, 4, 0]} maxBarSize={16} />
      </BarChart>
    </ResponsiveContainer>
  );
}

interface LineTrendProps {
  data: Array<{ date: string; [key: string]: string | number }>;
  lines: Array<{ key: string; name: string; color: string }>;
  className?: string;
}

export function LineTrend({ data, lines, className = '' }: LineTrendProps) {
  const formatted = data.map((d) => ({
    ...d,
    label: new Date(d.date as string).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  }));

  return (
    <ResponsiveContainer width="100%" height={280} className={className}>
      <LineChart data={formatted} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 12, fill: colors.text.muted }}
          axisLine={false}
          tickLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          tick={{ fontSize: 12, fill: colors.text.muted }}
          axisLine={false}
          tickLine={false}
          width={40}
        />
        <Tooltip content={<ChartTooltip />} />
        <Legend
          iconType="circle"
          iconSize={8}
          formatter={(value) => <span className="text-xs text-[var(--color-text-secondary)]">{value}</span>}
        />
        {lines.map((line) => (
          <Line
            key={line.key}
            type="monotone"
            dataKey={line.key}
            name={line.name}
            stroke={line.color}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 5, strokeWidth: 2, stroke: '#fff' }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
