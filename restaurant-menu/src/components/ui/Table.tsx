import React from 'react';
import { cn } from '../../lib/cn';

interface Column<T> {
  key: string;
  header: string;
  render?: (item: T, index: number) => React.ReactNode;
  className?: string;
  width?: string;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  onRowClick?: (item: T) => void;
  emptyMessage?: string;
  className?: string;
  selectable?: boolean;
  selectedIds?: string[];
  onSelectChange?: (ids: string[]) => void;
}

export function DataTable<T extends { id?: string }>({
  data,
  columns,
  onRowClick,
  emptyMessage = 'No data found',
  className,
  selectable,
  selectedIds,
  onSelectChange,
}: DataTableProps<T>) {
  const allIds = data.map((item) => item.id || '').filter(Boolean);
  const allSelected = allIds.length > 0 && allIds.every((id) => selectedIds?.includes(id));

  const handleSelectAll = () => {
    if (allSelected) {
      onSelectChange?.([]);
    } else {
      onSelectChange?.(allIds);
    }
  };

  const handleSelectRow = (id: string) => {
    if (!selectedIds) return;
    if (selectedIds.includes(id)) {
      onSelectChange?.(selectedIds.filter((i) => i !== id));
    } else {
      onSelectChange?.([...selectedIds, id]);
    }
  };

  return (
    <div className={cn('w-full overflow-x-auto rounded-xl border border-default', className)}>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-default bg-tertiary/50">
            {selectable && (
              <th className="w-10 px-4 py-3 text-left">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={handleSelectAll}
                  className="w-4 h-4 rounded border-default text-primary focus:ring-(--color-primary) cursor-pointer accent-primary"
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn(
                  'px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted',
                  col.className
                )}
                style={{ width: col.width }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + (selectable ? 1 : 0)}
                className="px-4 py-16 text-center text-muted text-sm"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((item, index) => (
              <tr
                key={item.id || index}
                onClick={() => onRowClick?.(item)}
                className={cn(
                  'border-b border-default last:border-0',
                  'transition-colors duration-100',
                  'hover:bg-tertiary/60',
                  onRowClick && 'cursor-pointer',
                  selectedIds?.includes(item.id || '') && 'bg-primary-soft/30'
                )}
              >
                {selectable && (
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selectedIds?.includes(item.id || '') || false}
                      onChange={() => handleSelectRow(item.id || '')}
                      className="w-4 h-4 rounded border-default text-primary focus:ring-(--color-primary) cursor-pointer accent-primary"
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.key} className={cn('px-4 py-3 text-primary', col.className)}>
                    {col.render ? col.render(item, index) : (item as Record<string, unknown>)[col.key] as React.ReactNode}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
