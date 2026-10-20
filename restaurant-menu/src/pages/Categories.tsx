import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Eye, EyeOff, ChevronUp, ChevronDown, Layers } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { categories } from '../data/mockData';

export function Categories() {
  const [cats, setCats] = useState(categories);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editCat, setEditCat] = useState<typeof categories[number] | null>(null);

  const toggleVisibility = (id: string) => {
    setCats((prev) => prev.map((c) => c.id === id ? { ...c, isActive: !c.isActive } : c));
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newCats = [...cats];
    const a = newCats[index - 1]!;
    const b = newCats[index]!;
    [newCats[index - 1], newCats[index]] = [b, a];
    setCats(newCats.map((c, i) => ({ ...c, sortOrder: i + 1 })));
  };

  const moveDown = (index: number) => {
    if (index === cats.length - 1) return;
    const newCats = [...cats];
    const a = newCats[index]!;
    const b = newCats[index + 1]!;
    [newCats[index], newCats[index + 1]] = [b, a];
    setCats(newCats.map((c, i) => ({ ...c, sortOrder: i + 1 })));
  };

  return (
    <div className="space-y-6 max-w-[1200px]">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>Categories</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{cats.length} categories, {cats.reduce((a, c) => a + c.itemCount, 0)} total items</p>
        </div>
        <Button onClick={() => setShowAddModal(true)} leftIcon={<Plus size={14} />}>Add Category</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {cats.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-surface border border-default rounded-2xl p-5 shadow-sm"
            style={{ opacity: cat.isActive ? 1 : 0.6 }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                  style={{ backgroundColor: cat.color + '20', color: cat.color }}
                >
                  {cat.icon}
                </div>
                <div>
                  <h3 className="text-sm font-semibold flex items-center gap-1.5" style={{ color: 'var(--color-text-primary)' }}>
                    {cat.name}
                    {!cat.isActive && <EyeOff size={12} style={{ color: 'var(--color-text-muted)' }} />}
                  </h3>
                  <p className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>{cat.itemCount} items</p>
                </div>
              </div>
              <button
                onClick={() => toggleVisibility(cat.id)}
                className="w-7 h-7 rounded-lg transition-colors cursor-pointer"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <Eye size={13} />
              </button>
            </div>
            <p className="text-xs mb-3" style={{ color: 'var(--color-text-muted)' }}>{cat.description}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-0.5">
                <button onClick={() => moveUp(i)} disabled={i === 0} className="w-6 h-6 rounded flex items-center justify-center transition-colors cursor-pointer" style={{ color: 'var(--color-text-muted)' }}>
                  <ChevronUp size={12} />
                </button>
                <button onClick={() => moveDown(i)} disabled={i === cats.length - 1} className="w-6 h-6 rounded flex items-center justify-center transition-colors cursor-pointer" style={{ color: 'var(--color-text-muted)' }}>
                  <ChevronDown size={12} />
                </button>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => setEditCat(cat)} className="w-7 h-7 rounded-lg transition-colors cursor-pointer" style={{ color: 'var(--color-text-muted)' }}>
                  <Eye size={12} />
                </button>
                <button className="w-7 h-7 rounded-lg transition-colors cursor-pointer" style={{ color: 'var(--color-danger)' }}>
                  <Plus size={12} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* QR Menu Preview */}
      <div className="bg-surface border border-default rounded-2xl p-5 shadow-sm">
        <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--color-text-primary)' }}>
          <Layers size={14} style={{ color: 'var(--color-primary)' }} />
          QR Menu — Category Navigation Preview
        </h3>
        <div className="flex flex-wrap gap-2">
          {cats.filter((c) => c.isActive).map((cat) => (
            <button
              key={cat.id}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-glass border transition-all cursor-pointer"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
            >
              <span style={{ color: cat.color }}>{cat.icon}</span>
              {cat.name}
              <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>({cat.itemCount})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal
        open={showAddModal || !!editCat}
        onOpenChange={(open) => { if (!open) { setShowAddModal(false); setEditCat(null); } }}
        title={editCat ? 'Edit Category' : 'Add Category'}
        description="Manage menu categories"
        size="md"
      >
        <div className="space-y-4 mt-2">
          <Input label="Category Name" placeholder="e.g. Desserts" defaultValue={editCat?.name} />
          <Input label="Description" placeholder="Brief description" defaultValue={editCat?.description} />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>Icon (Emoji)</label>
              <input
                defaultValue={editCat?.icon || '🍽️'}
                className="w-full h-10 px-3 rounded-xl text-center text-lg bg-input border border-input"
                style={{ color: 'var(--color-input-text)' }}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>Color</label>
              <input
                type="color"
                defaultValue={editCat?.color || '#3b82f6'}
                className="w-full h-10 px-1 rounded-xl cursor-pointer bg-input border border-input"
              />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" className="flex-1" onClick={() => { setShowAddModal(false); setEditCat(null); }}>Cancel</Button>
            <Button className="flex-1" onClick={() => { setShowAddModal(false); setEditCat(null); }}>
              {editCat ? 'Save Changes' : 'Add Category'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
