import { useState } from 'react';
import { useParams } from 'react-router';
import {
  ArrowLeft,
  Save,
  Eye,
  Image,
  DollarSign,
  Package,
  Truck,
  Search,
  Tag,
  Plus,
  X,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Input, Textarea } from '../components/ui/Input';
import { Toggle } from '../components/ui/Toggle';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Avatar } from '../components/ui/Avatar';
import { products, productCategories } from '../data/products';
import { useToast } from '../components/ui/Toast';

export default function ProductDetails() {
  const { toast } = useToast();
  const { productId } = useParams<{ productId: string }>();
  const product = products.find((p) => p.id === productId);

  const [activeTab, setActiveTab] = useState('details');
  const [activeImage, setActiveImage] = useState(0);
  const [tags, setTags] = useState<string[]>(product?.tags || []);
  const [tagInput, setTagInput] = useState('');

  const handlePreview = () => {
    toast('Opening product preview in a new tab...', 'info');
  };

  const handleSaveDraft = () => {
    toast('Product draft saved');
  };

  const handlePublish = () => {
    toast('Product published successfully');
  };

  const handleAddImages = () => {
    toast('Image upload would open a file picker — demo mode', 'info');
  };

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <p className="text-lg font-medium text-[var(--color-text)]">Product not found</p>
        <p className="text-sm text-[var(--color-text-muted)] mt-2">The product you're looking for doesn't exist.</p>
      </div>
    );
  }

  const tabs = [
    { id: 'details', label: 'Details' },
    { id: 'inventory', label: 'Inventory' },
    { id: 'shipping', label: 'Shipping' },
    { id: 'seo', label: 'SEO' },
  ];

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  return (
    <div className="max-w-[1200px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <Breadcrumbs items={[{ label: 'Products', href: '/products' }, { label: product.name }]} />
          <div className="flex items-center gap-3 mt-2">
            <h1 className="text-2xl font-bold text-[var(--color-text)]">{product.name}</h1>
            <Badge variant={product.status as 'active' | 'draft' | 'archived'} size="lg" dot>
              {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <Button variant="outline" size="sm" icon={<Eye className="w-4 h-4" />} onClick={handlePreview}>
            Preview
          </Button>
          <Button variant="outline" size="sm" icon={<Save className="w-4 h-4" />} onClick={handleSaveDraft}>
            Save Draft
          </Button>
          <Button size="sm" onClick={handlePublish}>Publish</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="xl:col-span-2 space-y-6">
          {/* Tabs */}
          <div className="flex border-b border-[var(--color-border)]">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-[var(--color-primary)] text-[var(--color-primary)]'
                    : 'border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'details' && (
            <>
              <Card>
                <h2 className="text-base font-semibold text-[var(--color-text)] mb-4">Product Information</h2>
                <div className="space-y-4">
                  <Input label="Product Name" defaultValue={product.name} />
                  <div>
                    <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Description</label>
                    <Textarea
                      defaultValue={product.description}
                      rows={5}
                      placeholder="Enter product description..."
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="SKU" defaultValue={product.sku} />
                    <Input label="Category" defaultValue={product.category} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Tags</label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {tags.map((tag) => (
                        <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 bg-[var(--color-neutral-100)] rounded-full text-xs font-medium text-[var(--color-text-secondary)]">
                          {tag}
                          <button onClick={() => removeTag(tag)} className="cursor-pointer hover:text-[var(--color-danger)]">
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Input
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }}
                        placeholder="Add a tag..."
                        className="flex-1"
                      />
                      <Button variant="outline" size="md" onClick={addTag} icon={<Plus className="w-4 h-4" />}>
                        Add
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>

              <Card>
                <h2 className="text-base font-semibold text-[var(--color-text)] mb-4">Pricing</h2>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Regular Price" type="number" defaultValue={product.price} icon={<DollarSign className="w-4 h-4" />} />
                  <Input label="Sale Price" type="number" defaultValue={product.salePrice || ''} icon={<DollarSign className="w-4 h-4" />} hint="Leave empty if no sale" />
                  <Input label="Cost per Item" type="number" defaultValue={product.cost} icon={<DollarSign className="w-4 h-4" />} />
                  <div>
                    <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Margin</label>
                    <div className="h-10 px-3 flex items-center rounded-[var(--radius)] border border-[var(--color-border)] bg-[var(--color-neutral-50)] text-sm text-[var(--color-success)] font-medium">
                      {product.cost > 0 ? `${Math.round(((product.price - product.cost) / product.price) * 100)}%` : '—'}
                    </div>
                  </div>
                </div>
              </Card>
            </>
          )}

          {activeTab === 'inventory' && (
            <Card>
              <h2 className="text-base font-semibold text-[var(--color-text)] mb-4">Inventory Management</h2>
              <div className="grid grid-cols-2 gap-4">
                <Input label="Stock Quantity" type="number" defaultValue={product.stock} />
                <Input label="Low Stock Threshold" type="number" defaultValue={product.lowStockThreshold} />
                <Input label="Reorder Point" type="number" defaultValue={product.lowStockThreshold + 5} />
                <Input label="Weight" defaultValue={product.weight} />
              </div>
              {product.variants && product.variants.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-[var(--color-text)] mb-3">Product Variants</h3>
                  <div className="border border-[var(--color-border)] rounded-[var(--radius-lg)] overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-[var(--color-neutral-50)]">
                        <tr>
                          <th className="px-4 py-2.5 text-left text-xs font-semibold text-[var(--color-text-secondary)]">Variant</th>
                          <th className="px-4 py-2.5 text-left text-xs font-semibold text-[var(--color-text-secondary)]">SKU</th>
                          <th className="px-4 py-2.5 text-right text-xs font-semibold text-[var(--color-text-secondary)]">Price</th>
                          <th className="px-4 py-2.5 text-right text-xs font-semibold text-[var(--color-text-secondary)]">Stock</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--color-border)]">
                        {product.variants.map((v) => (
                          <tr key={v.id} className="hover:bg-[var(--color-neutral-50)]">
                            <td className="px-4 py-2.5 text-sm text-[var(--color-text)]">{v.name}</td>
                            <td className="px-4 py-2.5 text-sm text-[var(--color-text-muted)] font-mono">{v.sku}</td>
                            <td className="px-4 py-2.5 text-sm text-[var(--color-text)] text-right">${v.price.toFixed(2)}</td>
                            <td className="px-4 py-2.5 text-sm text-right">
                              <span className={`font-medium ${
                                v.stock <= 10 ? 'text-[var(--color-warning)]' : 'text-[var(--color-text)]'
                              }`}>
                                {v.stock}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </Card>
          )}

          {activeTab === 'shipping' && (
            <Card>
              <h2 className="text-base font-semibold text-[var(--color-text)] mb-4">Shipping</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Shipping Class</label>
                  <select className="w-full h-10 px-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] cursor-pointer focus:border-[var(--color-primary)] focus:outline-none">
                    <option value="standard">Standard Shipping</option>
                    <option value="oversized">Oversized</option>
                    <option value="freight">Freight</option>
                  </select>
                </div>
                {product.dimensions && (
                  <div className="grid grid-cols-3 gap-4">
                    <Input label="Length (cm)" type="number" defaultValue={product.dimensions.l} />
                    <Input label="Width (cm)" type="number" defaultValue={product.dimensions.w} />
                    <Input label="Height (cm)" type="number" defaultValue={product.dimensions.h} />
                  </div>
                )}
              </div>
            </Card>
          )}

          {activeTab === 'seo' && (
            <Card>
              <h2 className="text-base font-semibold text-[var(--color-text)] mb-4">SEO & Meta</h2>
              <div className="space-y-4">
                <Input label="SEO Title" defaultValue={product.seo.title} />
                <Textarea label="SEO Description" defaultValue={product.seo.description} rows={3} />
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Meta Preview</label>
                  <div className="p-4 border border-[var(--color-border)] rounded-[var(--radius-lg)] bg-[var(--color-neutral-50)]">
                    <p className="text-sm text-[var(--color-primary)] truncate">{product.seo.title || 'Product Title'}</p>
                    <p className="text-xs text-[var(--color-success)] truncate mt-0.5">apexgoods.co / products / {product.sku}</p>
                    <p className="text-xs text-[var(--color-text-muted)] mt-1 line-clamp-2">{product.seo.description || 'Product description...'}</p>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Gallery */}
          <Card>
            <h2 className="text-base font-semibold text-[var(--color-text)] mb-4">Product Gallery</h2>
            <div className="space-y-3">
              <div className="relative aspect-square rounded-[var(--radius-lg)] overflow-hidden bg-[var(--color-neutral-100)]">
                <img
                  src={product.images[activeImage] || product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-2">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`w-16 h-16 rounded-[var(--radius)] overflow-hidden border-2 transition-colors cursor-pointer ${
                        activeImage === i ? 'border-[var(--color-primary)]' : 'border-transparent hover:border-[var(--color-border-hover)]'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
              <Button variant="outline" size="sm" className="w-full" icon={<Image className="w-4 h-4" />} onClick={handleAddImages}>
                Add Images
              </Button>
            </div>
          </Card>

          {/* Summary */}
          <Card>
            <h2 className="text-base font-semibold text-[var(--color-text)] mb-4">Summary</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--color-text-secondary)]">Price</span>
                <span className="font-semibold text-[var(--color-text)]">${product.price.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--color-text-secondary)]">In Stock</span>
                <span className={`font-semibold ${
                  product.stock === 0 ? 'text-[var(--color-danger)]' :
                  product.stock <= product.lowStockThreshold ? 'text-[var(--color-warning)]' :
                  'text-[var(--color-text)]'
                }`}>
                  {product.stock} units
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--color-text-secondary)]">Total Sales</span>
                <span className="font-semibold text-[var(--color-text)]">{product.salesCount}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--color-text-secondary)]">Revenue</span>
                <span className="font-semibold text-[var(--color-text)]">
                  ${(product.salesCount * product.price).toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--color-text-secondary)]">Views</span>
                <span className="font-semibold text-[var(--color-text)]">{product.viewsCount.toLocaleString()}</span>
              </div>
            </div>
          </Card>

          {/* Organization */}
          <Card>
            <h2 className="text-base font-semibold text-[var(--color-text)] mb-4">Organization</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Category</label>
                <select
                  defaultValue={product.category}
                  className="w-full h-10 px-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] cursor-pointer focus:border-[var(--color-primary)] focus:outline-none"
                >
                  {productCategories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Subcategory</label>
                <select
                  defaultValue={product.subcategory || ''}
                  className="w-full h-10 px-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] cursor-pointer focus:border-[var(--color-primary)] focus:outline-none"
                >
                  <option value="">None</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Status */}
          <Card>
            <h2 className="text-base font-semibold text-[var(--color-text)] mb-4">Publish</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[var(--color-text)]">Status</p>
                  <p className="text-xs text-[var(--color-text-muted)]">Control product visibility</p>
                </div>
                <Toggle checked={product.status === 'active'} onChange={() => {}} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[var(--color-text)]">Featured</p>
                  <p className="text-xs text-[var(--color-text-muted)]">Show on homepage</p>
                </div>
                <Toggle checked={false} onChange={() => {}} />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
