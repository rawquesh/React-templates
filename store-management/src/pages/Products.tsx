import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import {
  Plus,
  Grid,
  List,
  MoreHorizontal,
  Eye,
  Edit,
  Archive,
  Star,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Pagination } from '../components/ui/Pagination';
import { SearchInput, Input, Textarea } from '../components/ui/Input';
import { Table } from '../components/ui/Table';
import { Dropdown } from '../components/ui/Dropdown';
import { PageHeader } from '../components/ui/FilterBar';
import { Modal } from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';
import { products, productCategories, productStats, type Product } from '../data/products';
import { exportToCSV } from '../utils/export';

const PAGE_SIZE = 12;

export default function Products() {
  const { toast } = useToast();
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showArchiveConfirm, setShowArchiveConfirm] = useState(false);
  const [archivingProduct, setArchivingProduct] = useState<Product | null>(null);

  const handleAddProduct = () => {
    toast('Product created successfully — go to product details to complete', 'info');
    setShowAddModal(false);
  };

  const handleArchiveProduct = () => {
    if (archivingProduct) {
      toast(`"${archivingProduct.name}" has been archived`);
      setArchivingProduct(null);
      setShowArchiveConfirm(false);
    }
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
    }
    if (category) result = result.filter((p) => p.category === category);
    if (status) result = result.filter((p) => p.status === status);
    return result;
  }, [search, category, status]);

  const paginatedProducts = filteredProducts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const listColumns = [
    {
      key: 'name',
      header: 'Product',
      render: (p: Product) => (
        <div className="flex items-center gap-3">
          <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-[var(--radius)] object-cover" />
          <div>
            <p className="font-medium text-sm text-[var(--color-text)]">{p.name}</p>
            <p className="text-xs text-[var(--color-text-muted)]">{p.sku}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      render: (p: Product) => <span className="text-sm text-[var(--color-text-secondary)]">{p.category}</span>,
    },
    {
      key: 'price',
      header: 'Price',
      align: 'right' as const,
      render: (p: Product) => (
        <div className="text-right">
          {p.salePrice ? (
            <>
              <span className="text-sm font-semibold text-[var(--color-danger)]">${p.salePrice.toFixed(2)}</span>
              <span className="text-xs text-[var(--color-text-muted)] line-through ml-1">${p.price.toFixed(2)}</span>
            </>
          ) : (
            <span className="text-sm font-semibold text-[var(--color-text)]">${p.price.toFixed(2)}</span>
          )}
        </div>
      ),
    },
    {
      key: 'stock',
      header: 'Stock',
      align: 'center' as const,
      render: (p: Product) => (
        <span className={`text-sm font-medium ${
          p.stock === 0 ? 'text-[var(--color-danger)]' :
          p.stock <= p.lowStockThreshold ? 'text-[var(--color-warning)]' :
          'text-[var(--color-text)]'
        }`}>
          {p.stock}
        </span>
      ),
    },
    {
      key: 'sales',
      header: 'Sales',
      align: 'right' as const,
      render: (p: Product) => <span className="text-sm text-[var(--color-text-secondary)]">{p.salesCount}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (p: Product) => (
        <Badge variant={p.status as 'active' | 'draft' | 'archived'} size="sm" dot>
          {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: '',
      width: '48px',
      align: 'right' as const,
      render: (p: Product) => (
        <Dropdown
          align="right"
          items={[
            { id: 'view', label: 'View', icon: <Eye className="w-4 h-4" />, onClick: () => { toast(`Opening ${p.name}...`, 'info'); } },
            { id: 'edit', label: 'Edit', icon: <Edit className="w-4 h-4" />, onClick: () => { toast(`Opening editor for ${p.name}`); } },
            { id: 'div', label: '', divider: true },
            { id: 'archive', label: 'Archive', icon: <Archive className="w-4 h-4" />, onClick: () => { setArchivingProduct(p); setShowArchiveConfirm(true); }, danger: true },
          ]}
        />
      ),
    },
  ];

  return (
    <div className="max-w-[1400px] mx-auto">
      <PageHeader
        title="Products"
        description={`${productStats.active} active products in your catalog`}
        actions={
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-[var(--color-neutral-100)] rounded-[var(--radius)]">
              <button
                onClick={() => setView('grid')}
                className={`p-1.5 rounded-[6px] transition-colors cursor-pointer ${view === 'grid' ? 'bg-white shadow-sm text-[var(--color-text)]' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setView('list')}
                className={`p-1.5 rounded-[6px] transition-colors cursor-pointer ${view === 'list' ? 'bg-white shadow-sm text-[var(--color-text)]' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
            <Button icon={<Plus className="w-4 h-4" />} onClick={() => setShowAddModal(true)}>Add Product</Button>
          </div>
        }
      />

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
        {[
          { label: 'Total Products', value: productStats.total },
          { label: 'Active', value: productStats.active, color: 'text-[var(--color-success)]' },
          { label: 'Low Stock', value: productStats.lowStock, color: 'text-[var(--color-warning)]' },
          { label: 'Out of Stock', value: productStats.outOfStock, color: 'text-[var(--color-danger)]' },
        ].map(({ label, value, color }) => (
          <Card key={label} padding="sm">
            <p className="text-xs font-medium text-[var(--color-text-muted)]">{label}</p>
            <p className={`text-xl font-bold mt-1 ${color || 'text-[var(--color-text)]'}`}>{value}</p>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card className="mt-6" padding="sm">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <SearchInput
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              placeholder="Search products..."
            />
          </div>
          <select
            value={category}
            onChange={(e) => { setCategory(e.target.value); setCurrentPage(1); }}
            className="h-10 px-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] cursor-pointer focus:border-[var(--color-primary)] focus:outline-none"
          >
            <option value="">All Categories</option>
            {productCategories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select
            value={status}
            onChange={(e) => { setStatus(e.target.value); setCurrentPage(1); }}
            className="h-10 px-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] cursor-pointer focus:border-[var(--color-primary)] focus:outline-none"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
          {(search || category || status) && (
            <Button variant="ghost" size="sm" onClick={() => { setSearch(''); setCategory(''); setStatus(''); setCurrentPage(1); }}>
              Clear
            </Button>
          )}
        </div>

        {/* Category pills */}
        <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-1">
          <button
            onClick={() => { setCategory(''); setCurrentPage(1); }}
            className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
              !category ? 'bg-[var(--color-primary)] text-white' : 'bg-[var(--color-neutral-100)] text-[var(--color-text-secondary)] hover:bg-[var(--color-neutral-200)]'
            }`}
          >
            All
          </button>
          {productCategories.map((c) => (
            <button
              key={c}
              onClick={() => { setCategory(c); setCurrentPage(1); }}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                category === c ? 'bg-[var(--color-primary)] text-white' : 'bg-[var(--color-neutral-100)] text-[var(--color-text-secondary)] hover:bg-[var(--color-neutral-200)]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Card>

      {/* Results */}
      <div className="flex items-center justify-between mt-4 mb-3">
        <p className="text-sm text-[var(--color-text-muted)]">
          {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
        </p>
      </div>

      {view === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {paginatedProducts.map((product) => (
            <Card key={product.id} padding="none" hover className="overflow-hidden">
              <div className="relative">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant={product.status as 'active' | 'draft' | 'archived'} size="sm">
                    {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3">
                  <Dropdown
                    align="right"
                    trigger={
                      <button className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors cursor-pointer shadow-sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    }
                    items={[
                      { id: 'view', label: 'View', icon: <Eye className="w-4 h-4" />, onClick: () => { toast(`Opening ${product.name}...`, 'info'); } },
                      { id: 'edit', label: 'Edit', icon: <Edit className="w-4 h-4" />, onClick: () => { toast(`Opening editor for ${product.name}`); } },
                      { id: 'div', label: '', divider: true },
                      { id: 'archive', label: 'Archive', icon: <Archive className="w-4 h-4" />, onClick: () => { setArchivingProduct(product); setShowArchiveConfirm(true); }, danger: true },
                    ]}
                  />
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs text-[var(--color-text-muted)] mb-1">{product.category}</p>
                <h3 className="font-semibold text-sm text-[var(--color-text)] line-clamp-2 leading-snug">{product.name}</h3>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">{product.sku}</p>
                <div className="flex items-center justify-between mt-3">
                  <div>
                    {product.salePrice ? (
                      <div className="flex items-center gap-1.5">
                        <span className="text-base font-bold text-[var(--color-danger)]">${product.salePrice.toFixed(2)}</span>
                        <span className="text-xs text-[var(--color-text-muted)] line-through">${product.price.toFixed(2)}</span>
                      </div>
                    ) : (
                      <span className="text-base font-bold text-[var(--color-text)]">${product.price.toFixed(2)}</span>
                    )}
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-semibold ${
                      product.stock === 0 ? 'text-[var(--color-danger)]' :
                      product.stock <= product.lowStockThreshold ? 'text-[var(--color-warning)]' :
                      'text-[var(--color-text)]'
                    }`}>
                      {product.stock === 0 ? 'Out of stock' : `${product.stock} in stock`}
                    </p>
                    <div className="flex items-center gap-1 mt-0.5 justify-end">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span className="text-xs text-[var(--color-text-muted)]">{product.rating} ({product.reviewCount})</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card padding="none">
          <Table
            columns={listColumns}
            data={paginatedProducts}
            keyExtractor={(p) => p.id}
            emptyMessage="No products found"
          />
        </Card>
      )}

      {/* Pagination */}
      <div className="mt-6">
        <Pagination
          current={currentPage}
          total={filteredProducts.length}
          pageSize={PAGE_SIZE}
          onChange={setCurrentPage}
        />
      </div>

      {/* Add Product Modal */}
      <Modal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Product"
        description="Create a new product in your catalog"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button onClick={handleAddProduct}>Create Product</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input label="Product Name" placeholder="e.g. Premium Leather Wallet" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="SKU" placeholder="e.g. LT-WL-SLM-BLK" />
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Category</label>
              <select className="w-full h-10 px-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] cursor-pointer focus:border-[var(--color-primary)] focus:outline-none">
                {productCategories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <Textarea label="Description" placeholder="Enter product description..." rows={3} />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Price ($)" type="number" placeholder="0.00" />
            <Input label="Cost per Item ($)" type="number" placeholder="0.00" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Stock Quantity" type="number" placeholder="0" />
            <Input label="Low Stock Threshold" type="number" placeholder="10" />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Status</label>
            <select className="w-full h-10 px-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] cursor-pointer focus:border-[var(--color-primary)] focus:outline-none">
              <option value="active">Active</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>
      </Modal>

      {/* Archive Confirmation Modal */}
      <Modal
        open={showArchiveConfirm}
        onClose={() => { setShowArchiveConfirm(false); setArchivingProduct(null); }}
        title="Archive Product"
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => { setShowArchiveConfirm(false); setArchivingProduct(null); }}>Cancel</Button>
            <Button variant="danger" onClick={handleArchiveProduct}>Archive Product</Button>
          </>
        }
      >
        <p className="text-sm text-[var(--color-text-secondary)]">
          Are you sure you want to archive <strong className="text-[var(--color-text)]">{archivingProduct?.name}</strong>? Archived products are hidden from your storefront but can be restored later.
        </p>
      </Modal>
    </div>
  );
}
