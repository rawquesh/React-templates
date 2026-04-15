import { useState, useMemo } from 'react';
import {
  Plus,
  Download,
  AlertTriangle,
  AlertCircle,
  Package,
  Boxes,
  TrendingUp,
  ArrowUpDown,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Pagination } from '../components/ui/Pagination';
import { SearchInput, Input } from '../components/ui/Input';
import { Table } from '../components/ui/Table';
import { Modal } from '../components/ui/Modal';
import { PageHeader } from '../components/ui/FilterBar';
import { inventoryItems, stockMovements, warehouses, inventoryStats, type InventoryItem, type StockMovement } from '../data/inventory';
import { LineTrend } from '../components/charts/RevenueChart';
import { useToast } from '../components/ui/Toast';
import { exportToCSV } from '../utils/export';

const PAGE_SIZE = 15;

function generateStockHistory() {
  const data = [];
  for (let i = 29; i >= 0; i--) {
    const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
    data.push({
      date: date.toISOString().split('T')[0] ?? date.toLocaleDateString(),
      in: Math.round(Math.random() * 50 + 10),
      out: Math.round(Math.random() * 30 + 5),
    });
  }
  return data;
}

export default function Inventory() {
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [warehouse, setWarehouse] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showRestockModal, setShowRestockModal] = useState(false);
  const [showAdjustModal, setShowAdjustModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [adjustType, setAdjustType] = useState<'add' | 'remove'>('add');

  const stockHistory = useMemo(() => generateStockHistory(), []);

  const handleExport = () => {
    const rows = filteredItems.map((item) => ({
      sku: item.sku,
      name: item.productName,
      category: item.category,
      location: item.location,
      stock: item.stock,
      incoming: item.incoming,
      retail: item.retailPrice,
      cost: item.cost,
      supplier: item.supplier,
    }));
    exportToCSV(rows, [
      { key: 'sku' as keyof typeof rows[0], header: 'SKU' },
      { key: 'name' as keyof typeof rows[0], header: 'Product' },
      { key: 'category' as keyof typeof rows[0], header: 'Category' },
      { key: 'location' as keyof typeof rows[0], header: 'Location' },
      { key: 'stock' as keyof typeof rows[0], header: 'Stock' },
      { key: 'incoming' as keyof typeof rows[0], header: 'Incoming' },
      { key: 'retail' as keyof typeof rows[0], header: 'Retail Price' },
      { key: 'cost' as keyof typeof rows[0], header: 'Cost' },
      { key: 'supplier' as keyof typeof rows[0], header: 'Supplier' },
    ], 'inventory');
    toast('Inventory exported as CSV');
  };

  const handleRestock = () => {
    toast(`${selectedItem?.productName} restock confirmed`);
    setShowRestockModal(false);
    setSelectedItem(null);
  };

  const handleAdjust = () => {
    toast(`${selectedItem?.productName} stock adjusted`);
    setShowAdjustModal(false);
    setSelectedItem(null);
  };

  const filteredItems = useMemo(() => {
    let result = [...inventoryItems];
    if (warehouse !== 'all') result = result.filter((i) => i.warehouse === warehouse);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((i) => i.productName.toLowerCase().includes(q) || i.sku.toLowerCase().includes(q));
    }
    if (stockFilter === 'low') result = result.filter((i) => i.stock > 0 && i.stock <= i.lowStockThreshold);
    else if (stockFilter === 'out') result = result.filter((i) => i.stock === 0);
    else if (stockFilter === 'healthy') result = result.filter((i) => i.stock > i.lowStockThreshold);
    if (categoryFilter) result = result.filter((i) => i.category === categoryFilter);
    return result;
  }, [search, warehouse, stockFilter, categoryFilter]);

  const paginatedItems = filteredItems.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const categories = [...new Set(inventoryItems.map((i) => i.category))];
  const lowStockCount = inventoryItems.filter((i) => i.stock > 0 && i.stock <= i.lowStockThreshold).length;
  const outOfStockCount = inventoryItems.filter((i) => i.stock === 0).length;

  const columns = [
    {
      key: 'product',
      header: 'Product / SKU',
      width: '280px',
      render: (item: InventoryItem) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-[var(--radius)] bg-[var(--color-neutral-100)] flex items-center justify-center flex-shrink-0">
            <Package className="w-5 h-5 text-[var(--color-text-muted)]" />
          </div>
          <div className="min-w-0">
            <p className="font-medium text-sm text-[var(--color-text)] truncate">{item.productName}</p>
            <p className="text-xs text-[var(--color-text-muted)] font-mono">{item.sku}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      render: (item: InventoryItem) => <span className="text-sm text-[var(--color-text-secondary)]">{item.category}</span>,
    },
    {
      key: 'warehouse',
      header: 'Location',
      render: (item: InventoryItem) => (
        <div className="text-sm">
          <p className="text-[var(--color-text)]">{warehouses.find((w) => w.id === item.warehouse)?.name}</p>
          <p className="text-xs text-[var(--color-text-muted)]">{item.location}</p>
        </div>
      ),
    },
    {
      key: 'stock',
      header: 'Stock',
      width: '180px',
      render: (item: InventoryItem) => {
        const maxDisplay = Math.max(item.stock + item.incoming + 20, item.reorderPoint * 2);
        const pct = Math.min(100, (item.stock / maxDisplay) * 100);
        return (
          <div className="w-full">
            <div className="flex items-center justify-between mb-1">
              <span className={`text-sm font-semibold ${
                item.stock === 0 ? 'text-[var(--color-danger)]' :
                item.stock <= item.lowStockThreshold ? 'text-[var(--color-warning)]' :
                'text-[var(--color-text)]'
              }`}>
                {item.stock === 0 ? 'Out of stock' : `${item.stock} units`}
              </span>
              {item.stock <= item.lowStockThreshold && item.stock > 0 && (
                <AlertTriangle className="w-3.5 h-3.5 text-[var(--color-warning)]" />
              )}
            </div>
            <div className="h-1.5 bg-[var(--color-neutral-200)] rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  item.stock === 0 ? 'bg-[var(--color-danger)]' :
                  item.stock <= item.lowStockThreshold ? 'bg-[var(--color-warning)]' :
                  'bg-[var(--color-success)]'
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>
            {item.incoming > 0 && (
              <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">{item.incoming} incoming</p>
            )}
          </div>
        );
      },
    },
    {
      key: 'retailPrice',
      header: 'Retail',
      align: 'right' as const,
      render: (item: InventoryItem) => (
        <span className="text-sm font-semibold text-[var(--color-text)]">${item.retailPrice.toFixed(2)}</span>
      ),
    },
    {
      key: 'value',
      header: 'Value',
      align: 'right' as const,
      render: (item: InventoryItem) => (
        <span className="text-sm font-semibold text-[var(--color-text)]">
          ${(item.stock * item.cost).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
        </span>
      ),
    },
    {
      key: 'supplier',
      header: 'Supplier',
      render: (item: InventoryItem) => <span className="text-sm text-[var(--color-text-secondary)] truncate">{item.supplier}</span>,
    },
    {
      key: 'actions',
      header: '',
      width: '48px',
      align: 'right' as const,
      render: (item: InventoryItem) => (
        <div className="flex items-center gap-1 justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => { setSelectedItem(item); setShowRestockModal(true); }}
          >
            Restock
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => { setSelectedItem(item); setShowAdjustModal(true); }}
          >
            Adjust
          </Button>
        </div>
      ),
    },
  ];

  const movementColumns = [
    {
      key: 'product',
      header: 'Product',
      render: (m: StockMovement) => (
        <div>
          <p className="text-sm font-medium text-[var(--color-text)]">{m.productName}</p>
          <p className="text-xs text-[var(--color-text-muted)] font-mono">{m.sku}</p>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      render: (m: StockMovement) => {
        const typeMap: Record<StockMovement['type'], { variant: 'success' | 'danger' | 'info' | 'warning'; label: string }> = {
          in: { variant: 'success', label: 'Stock In' },
          out: { variant: 'danger', label: 'Stock Out' },
          adjustment: { variant: 'warning', label: 'Adjustment' },
          return: { variant: 'info', label: 'Return' },
        };
        const { variant, label } = typeMap[m.type];
        return <Badge variant={variant} size="sm">{label}</Badge>;
      },
    },
    {
      key: 'quantity',
      header: 'Quantity',
      align: 'right' as const,
      render: (m: StockMovement) => (
        <span className={`text-sm font-semibold ${
          m.type === 'out' ? 'text-[var(--color-danger)]' : 'text-[var(--color-success)]'
        }`}>
          {m.type === 'out' ? '' : '+'}{m.quantity}
        </span>
      ),
    },
    {
      key: 'reason',
      header: 'Reason',
      render: (m: StockMovement) => <span className="text-sm text-[var(--color-text-secondary)]">{m.reason}</span>,
    },
    {
      key: 'timestamp',
      header: 'Date',
      render: (m: StockMovement) => (
        <span className="text-sm text-[var(--color-text-muted)]">
          {new Date(m.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
        </span>
      ),
    },
    {
      key: 'user',
      header: 'By',
      render: (m: StockMovement) => <span className="text-sm text-[var(--color-text-secondary)]">{m.user}</span>,
    },
  ];

  return (
    <div className="max-w-[1400px] mx-auto">
      <PageHeader
        title="Inventory"
        description="Track stock levels, movements, and supplier information"
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" icon={<Download className="w-4 h-4" />} onClick={handleExport}>
              Export
            </Button>
            <Button size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => { setSelectedItem(null); setShowRestockModal(true); }}>
              Add Stock
            </Button>
          </div>
        }
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {[
          { label: 'Total SKUs', value: inventoryStats.totalSKUs, icon: <Boxes className="w-5 h-5" />, color: 'text-[var(--color-primary)]' },
          { label: 'Total Units', value: inventoryStats.totalUnits.toLocaleString(), icon: <Package className="w-5 h-5" />, color: 'text-[var(--color-info)]' },
          { label: 'Inventory Value', value: `$${inventoryStats.totalValue.toLocaleString('en-US', { minimumFractionDigits: 0 })}`, icon: <TrendingUp className="w-5 h-5" />, color: 'text-[var(--color-success)]' },
          { label: 'Incoming Stock', value: inventoryStats.incoming.toLocaleString(), icon: <ArrowUpDown className="w-5 h-5" />, color: 'text-[var(--color-warning)]' },
        ].map(({ label, value, icon, color }) => (
          <Card key={label}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-[var(--color-text-muted)]">{label}</p>
                <p className="text-xl font-bold text-[var(--color-text)] mt-1">{value}</p>
              </div>
              <div className={`w-10 h-10 rounded-full bg-[var(--color-neutral-100)] flex items-center justify-center ${color}`}>
                {icon}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Alert cards */}
      {(lowStockCount > 0 || outOfStockCount > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {outOfStockCount > 0 && (
            <Card padding="sm" className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-danger-soft)] flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-5 h-5 text-[var(--color-danger)]" />
              </div>
              <div>
                <p className="font-semibold text-[var(--color-text)]">{outOfStockCount} product{outOfStockCount > 1 ? 's' : ''} out of stock</p>
                <p className="text-sm text-[var(--color-text-muted)]">Immediate restock needed</p>
              </div>
              <Button variant="outline" size="sm" className="ml-auto flex-shrink-0" onClick={() => setStockFilter('out')}>
                View
              </Button>
            </Card>
          )}
          {lowStockCount > 0 && (
            <Card padding="sm" className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-warning-soft)] flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5 text-[var(--color-warning)]" />
              </div>
              <div>
                <p className="font-semibold text-[var(--color-text)]">{lowStockCount} product{lowStockCount > 1 ? 's' : ''} low on stock</p>
                <p className="text-sm text-[var(--color-text-muted)]">Below low-stock threshold</p>
              </div>
              <Button variant="outline" size="sm" className="ml-auto flex-shrink-0" onClick={() => setStockFilter('low')}>
                View
              </Button>
            </Card>
          )}
        </div>
      )}

      {/* Stock Movement Chart */}
      <Card className="mt-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold text-[var(--color-text)]">Stock Movement</h3>
            <p className="text-sm text-[var(--color-text-muted)] mt-0.5">Incoming and outgoing stock — last 30 days</p>
          </div>
        </div>
        <LineTrend
          data={stockHistory}
          lines={[
            { key: 'in', name: 'Stock In', color: 'var(--color-success)' },
            { key: 'out', name: 'Stock Out', color: 'var(--color-danger)' },
          ]}
        />
      </Card>

      {/* Filters */}
      <Card className="mt-6" padding="sm">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <SearchInput
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              placeholder="Search by SKU or product name..."
            />
          </div>
          <select
            value={warehouse}
            onChange={(e) => { setWarehouse(e.target.value); setCurrentPage(1); }}
            className="h-10 px-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] cursor-pointer focus:border-[var(--color-primary)] focus:outline-none"
          >
            <option value="all">All Warehouses</option>
            {warehouses.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
          </select>
          <select
            value={stockFilter}
            onChange={(e) => { setStockFilter(e.target.value); setCurrentPage(1); }}
            className="h-10 px-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] cursor-pointer focus:border-[var(--color-primary)] focus:outline-none"
          >
            <option value="all">All Stock Levels</option>
            <option value="healthy">Healthy</option>
            <option value="low">Low Stock</option>
            <option value="out">Out of Stock</option>
          </select>
          <select
            value={categoryFilter}
            onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1); }}
            className="h-10 px-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] cursor-pointer focus:border-[var(--color-primary)] focus:outline-none"
          >
            <option value="">All Categories</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {(search || warehouse !== 'all' || stockFilter !== 'all' || categoryFilter) && (
            <Button variant="ghost" size="sm" onClick={() => { setSearch(''); setWarehouse('all'); setStockFilter('all'); setCategoryFilter(''); setCurrentPage(1); }}>
              Clear
            </Button>
          )}
        </div>
      </Card>

      {/* Inventory Table */}
      <div className="mt-4">
        <p className="text-sm text-[var(--color-text-muted)] mb-3">
          Showing {filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''}
        </p>
        <Card padding="none">
          <Table
            columns={columns}
            data={paginatedItems}
            keyExtractor={(i) => i.id}
            emptyMessage="No inventory items match your filters"
          />
        </Card>
      </div>

      <div className="mt-4">
        <Pagination
          current={currentPage}
          total={filteredItems.length}
          pageSize={PAGE_SIZE}
          onChange={setCurrentPage}
        />
      </div>

      {/* Stock Movement History */}
      <Card className="mt-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold text-[var(--color-text)]">Recent Stock Movements</h3>
            <p className="text-sm text-[var(--color-text-muted)] mt-0.5">Latest inventory changes</p>
          </div>
        </div>
        <Table
          columns={movementColumns}
          data={stockMovements}
          keyExtractor={(m) => m.id}
          emptyMessage="No movements recorded"
        />
      </Card>

      {/* Restock Modal */}
      <Modal
        open={showRestockModal}
        onClose={() => setShowRestockModal(false)}
        title="Restock Item"
        description={selectedItem?.productName}
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowRestockModal(false)}>Cancel</Button>
            <Button onClick={handleRestock}>Confirm Restock</Button>
          </>
        }
      >
        {selectedItem && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Current Stock</label>
                <div className="h-10 px-3 flex items-center rounded-[var(--radius)] border border-[var(--color-border)] bg-[var(--color-neutral-50)] text-sm font-semibold text-[var(--color-text)]">
                  {selectedItem.stock} units
                </div>
              </div>
              <Input label="Add Quantity" type="number" placeholder="Enter quantity" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Supplier</label>
              <div className="h-10 px-3 flex items-center rounded-[var(--radius)] border border-[var(--color-border)] bg-[var(--color-neutral-50)] text-sm text-[var(--color-text)]">
                {selectedItem.supplier}
              </div>
            </div>
            <Input label="PO Reference" placeholder="Enter PO number or reference" />
          </div>
        )}
      </Modal>

      {/* Adjust Modal */}
      <Modal
        open={showAdjustModal}
        onClose={() => setShowAdjustModal(false)}
        title="Adjust Stock"
        description={selectedItem?.productName}
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowAdjustModal(false)}>Cancel</Button>
            <Button variant="danger" onClick={handleAdjust}>Save Adjustment</Button>
          </>
        }
      >
        {selectedItem && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Current Stock</label>
                <div className="h-10 px-3 flex items-center rounded-[var(--radius)] border border-[var(--color-border)] bg-[var(--color-neutral-50)] text-sm font-semibold text-[var(--color-text)]">
                  {selectedItem.stock} units
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">New Stock</label>
                <Input type="number" placeholder="New total" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[var(--color-text-secondary)]">Adjustment Type</label>
              <div className="flex gap-2">
                {(['add', 'remove'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setAdjustType(t)}
                    className={`flex-1 h-10 rounded-[var(--radius)] border text-sm font-medium transition-colors cursor-pointer ${
                      adjustType === t
                        ? t === 'add' ? 'border-[var(--color-success)] text-[var(--color-success)] bg-[var(--color-success-soft)]' : 'border-[var(--color-danger)] text-[var(--color-danger)] bg-[var(--color-danger-soft)]'
                        : 'border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-hover)]'
                    }`}
                  >
                    {t === 'add' ? '+ Add' : '− Remove'}
                  </button>
                ))}
              </div>
            </div>
            <Input label="Quantity" type="number" placeholder="Enter quantity" />
            <Input label="Reason" placeholder="e.g. Cycle count, Damaged, etc." />
          </div>
        )}
      </Modal>
    </div>
  );
}
