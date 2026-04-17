import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus, Search, Grid3x3, List, MoreHorizontal,
  Edit2, Trash2, Eye, Copy, Star, QrCode
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { Select } from '../components/ui/Select';
import { menuItems, categories } from '../data/mockData';
import { formatCurrency } from '../lib/utils';

type ViewMode = 'grid' | 'list';

export function Menu() {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAvailability, setShowAvailability] = useState<'all' | 'available' | 'unavailable'>('all');
  const [selectedItem, setSelectedItem] = useState<typeof menuItems[0] | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.categoryId === selectedCategory;
    const matchesAvail = showAvailability === 'all' ||
      (showAvailability === 'available' && item.isAvailable) ||
      (showAvailability === 'unavailable' && !item.isAvailable);
    return matchesSearch && matchesCategory && matchesAvail;
  });

  const getCategoryName = (id: string) => categories.find((c) => c.id === id)?.name || '';

  return (
    <div className="space-y-6 max-w-[1400px]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>Menu Management</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{filteredItems.length} items across {categories.length} categories</p>
        </div>
        <Button onClick={() => setShowAddModal(true)} leftIcon={<Plus size={14} />}>
          Add Item
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex-1 min-w-[200px] max-w-sm">
          <Input
            placeholder="Search menu items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            leftIcon={<Search size={14} />}
          />
        </div>
        <Select
          value={selectedCategory}
          onValueChange={setSelectedCategory}
          options={[
            { value: 'all', label: 'All Categories' },
            ...categories.map((c) => ({ value: c.id, label: c.name }))
          ]}
          size="sm"
        />
        <div className="flex rounded-xl bg-glass border border-default p-0.5">
          {(['all', 'available', 'unavailable'] as const).map((av) => (
            <button
              key={av}
              onClick={() => setShowAvailability(av)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all capitalize cursor-pointer ${
                showAvailability === av ? 'bg-surface shadow-sm' : 'text-muted'
              }`}
              style={showAvailability === av ? { color: 'var(--color-text-primary)' } : {}}
            >
              {av}
            </button>
          ))}
        </div>
        <div className="flex rounded-xl bg-glass border border-default p-0.5">
          <button
            onClick={() => setViewMode('grid')}
            className="p-2 rounded-lg transition-all cursor-pointer"
            style={viewMode === 'grid' ? { backgroundColor: 'var(--color-surface)', color: 'var(--color-primary)' } : { color: 'var(--color-text-muted)' }}
          >
            <Grid3x3 size={14} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className="p-2 rounded-lg transition-all cursor-pointer"
            style={viewMode === 'list' ? { backgroundColor: 'var(--color-surface)', color: 'var(--color-primary)' } : { color: 'var(--color-text-muted)' }}
          >
            <List size={14} />
          </button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04, duration: 0.3 }}
              className="bg-surface border border-default rounded-2xl overflow-hidden group cursor-pointer shadow-sm"
              onClick={() => { setSelectedItem(item); setShowPreview(true); }}
            >
              <div className="relative h-40 overflow-hidden bg-glass">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute top-2 right-2 flex gap-1.5">
                  {item.isBestseller && (
                    <span className="px-2 py-0.5 rounded-full text-white text-[10px] font-bold flex items-center gap-0.5" style={{ background: 'rgba(245,158,11,0.9)' }}>
                      <Star size={8} style={{ fill: 'white', color: 'white' }} /> Bestseller
                    </span>
                  )}
                  <span className={`px-2 py-0.5 rounded-full text-white text-[10px] font-bold ${item.isAvailable ? '' : ''}`}
                    style={{ background: item.isAvailable ? 'rgba(16,185,129,0.9)' : 'rgba(239,68,68,0.9)' }}>
                    {item.isAvailable ? 'Available' : 'Unavailable'}
                  </span>
                </div>
                <div className="absolute bottom-2 left-2 flex gap-1">
                  {item.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="px-1.5 py-0.5 rounded-md bg-black/60 text-white text-[9px] font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h3 className="text-sm font-semibold leading-tight" style={{ color: 'var(--color-text-primary)' }}>{item.name}</h3>
                  <p className="text-sm font-bold shrink-0" style={{ color: 'var(--color-primary)' }}>{formatCurrency(item.price)}</p>
                </div>
                <p className="text-[11px] leading-relaxed line-clamp-2" style={{ color: 'var(--color-text-muted)' }}>{item.description}</p>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-default">
                  <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>{getCategoryName(item.categoryId)}</span>
                  <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>{item.prepTime} min</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="bg-surface border border-default rounded-2xl overflow-hidden shadow-sm">
          <table className="w-full">
            <thead>
              <tr className="border-b border-default" style={{ backgroundColor: 'rgba(0,0,0,0.02)' }}>
                <th className="px-4 py-3 text-left text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>Item</th>
                <th className="px-4 py-3 text-left text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>Category</th>
                <th className="px-4 py-3 text-left text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>Price</th>
                <th className="px-4 py-3 text-left text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>Tags</th>
                <th className="px-4 py-3 text-left text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>Prep</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item, i) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-default last:border-0 cursor-pointer"
                  style={{ backgroundColor: i % 2 === 0 ? 'transparent' : 'rgba(0,0,0,0.01)' }}
                  onClick={() => { setSelectedItem(item); setShowPreview(true); }}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <p className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{item.name}</p>
                        <p className="text-[10px] line-clamp-1 max-w-[200px]" style={{ color: 'var(--color-text-muted)' }}>{item.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{getCategoryName(item.categoryId)}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{formatCurrency(item.price)}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {item.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="px-1.5 py-0.5 rounded-md text-[10px]" style={{ backgroundColor: 'var(--color-bg-tertiary)', color: 'var(--color-text-muted)' }}>{tag}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={item.isAvailable ? 'success' : 'danger'} dot>
                      {item.isAvailable ? 'Available' : 'Unavailable'}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{item.prepTime} min</span>
                  </td>
                  <td className="px-4 py-3">
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg transition-colors cursor-pointer" style={{ color: 'var(--color-text-muted)' }}
                      onClick={(e) => e.stopPropagation()}>
                      <MoreHorizontal size={14} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Item Detail Modal */}
      <Modal
        open={showPreview}
        onOpenChange={setShowPreview}
        title={selectedItem?.name || 'Item Details'}
        description="Menu item details"
        size="lg"
      >
        {selectedItem && (
          <div className="space-y-6">
            <div className="relative h-48 rounded-xl overflow-hidden">
              <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)' }} />
              <div className="absolute bottom-3 left-4 right-4 flex justify-between items-end">
                <div>
                  <h2 className="text-xl font-bold text-white">{selectedItem.name}</h2>
                  <p className="text-xs text-white/70">{getCategoryName(selectedItem.categoryId)}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-white">{formatCurrency(selectedItem.price)}</p>
                  <Badge variant={selectedItem.isAvailable ? 'success' : 'danger'} dot>{selectedItem.isAvailable ? 'Available' : 'Unavailable'}</Badge>
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-text-muted)' }}>Description</p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-primary)' }}>{selectedItem.description}</p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 rounded-xl bg-glass border border-default">
                <p className="text-xs mb-1" style={{ color: 'var(--color-text-muted)' }}>Prep Time</p>
                <p className="text-sm font-bold" style={{ color: 'var(--color-text-primary)' }}>{selectedItem.prepTime} min</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-glass border border-default">
                <p className="text-xs mb-1" style={{ color: 'var(--color-text-muted)' }}>Calories</p>
                <p className="text-sm font-bold" style={{ color: 'var(--color-text-primary)' }}>{selectedItem.calories}</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-glass border border-default">
                <p className="text-xs mb-1" style={{ color: 'var(--color-text-muted)' }}>Tags</p>
                <p className="text-sm font-bold" style={{ color: 'var(--color-text-primary)' }}>{selectedItem.tags.length}</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-text-muted)' }}>Tags</p>
              <div className="flex flex-wrap gap-2">
                {selectedItem.tags.map((tag) => (
                  <Badge key={tag} variant="primary">{tag}</Badge>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="secondary" className="flex-1" leftIcon={<Edit2 size={14} />}>Edit Item</Button>
              <Button variant="danger" className="flex-1" leftIcon={<Trash2 size={14} />}>Remove</Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Item Modal */}
      <Modal
        open={showAddModal}
        onOpenChange={setShowAddModal}
        title="Add Menu Item"
        description="Add a new item to your menu"
        size="lg"
      >
        <div className="space-y-4 mt-2">
          <Input label="Item Name" placeholder="e.g. Truffle Pasta" />
          <div>
            <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>Description</label>
            <textarea
              className="w-full h-20 px-3 py-2 rounded-xl bg-input border border-input text-input placeholder:text-input-placeholder outline-none transition-all"
              style={{ color: 'var(--color-input-text)' }}
              placeholder="Describe the dish..."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Price ($)" type="number" placeholder="0.00" />
            <Select
              label="Category"
              value={categories.find(c => c)?.id || ''}
              onValueChange={() => {}}
              options={categories.map((c) => ({ value: c.id, label: c.name }))}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Prep Time (min)" type="number" placeholder="15" />
            <Input label="Calories" type="number" placeholder="350" />
          </div>
          <div className="flex flex-wrap gap-2">
            {['Vegetarian', 'Vegan', 'Gluten-Free', 'Spicy', 'Bestseller', 'New'].map((tag) => (
              <button
                key={tag}
                className="px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer"
                style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
              >
                + {tag}
              </button>
            ))}
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" className="flex-1" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button className="flex-1" onClick={() => setShowAddModal(false)}>Add Item</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
