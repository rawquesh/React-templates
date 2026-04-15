import type { ReactNode } from 'react';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';

interface Column<T> {
  key: string;
  header: string;
  width?: string;
  sortable?: boolean;
  align?: 'left' | 'center' | 'right';
  render?: (item: T, index: number) => ReactNode;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (item: T) => string;
  onRowClick?: (item: T) => void;
  emptyMessage?: string;
  loading?: boolean;
  stickyHeader?: boolean;
  className?: string;
  selectedKeys?: Set<string>;
  onSelect?: (key: string, checked: boolean) => void;
  selectAll?: boolean;
  onSelectAll?: (checked: boolean) => void;
}

export function Table<T>({
  columns,
  data,
  keyExtractor,
  onRowClick,
  emptyMessage = 'No data available',
  loading,
  stickyHeader = false,
  className = '',
  selectedKeys,
  onSelect,
  selectAll,
  onSelectAll,
}: TableProps<T>) {
  return (
    <div className={`overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white ${className}`}>
      <table className="w-full min-w-[600px]">
        <thead className={stickyHeader ? 'sticky top-0 z-10' : ''}>
          <tr className="bg-[var(--color-neutral-50)] border-b border-[var(--color-border)]">
            {selectAll !== undefined && onSelectAll !== undefined && (
              <th className="w-10 px-4 py-3">
                <input
                  type="checkbox"
                  checked={selectAll}
                  onChange={(e) => onSelectAll(e.target.checked)}
                  className="w-4 h-4 rounded border-[var(--color-border)] text-[var(--color-primary)] cursor-pointer"
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-4 py-3 text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider whitespace-nowrap ${col.align === 'center' ? 'text-center' : col.align === 'right' ? 'text-right' : 'text-left'}`}
                style={{ width: col.width }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="border-b border-[var(--color-border)] last:border-0">
                {columns.map((col, j) => (
                  <td key={j} className="px-4 py-3">
                    <div className="h-4 bg-[var(--color-neutral-100)] rounded animate-pulse" />
                  </td>
                ))}
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (selectAll !== undefined ? 1 : 0)} className="px-4 py-16 text-center text-sm text-[var(--color-text-muted)]">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((item, index) => {
              const key = keyExtractor(item);
              const isSelected = selectedKeys?.has(key);
              return (
                <tr
                  key={key}
                  className={`border-b border-[var(--color-border)] last:border-0 transition-colors duration-100 ${
                    isSelected ? 'bg-[var(--color-primary)]/5' : 'hover:bg-[var(--color-neutral-50)]'
                  } ${onRowClick ? 'cursor-pointer' : ''}`}
                  onClick={() => onRowClick?.(item)}
                >
                  {selectAll !== undefined && onSelect !== undefined && (
                    <td className="w-10 px-4 py-3" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => onSelect(key, e.target.checked)}
                        className="w-4 h-4 rounded border-[var(--color-border)] text-[var(--color-primary)] cursor-pointer"
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-4 py-3 text-sm text-[var(--color-text)] ${col.align === 'center' ? 'text-center' : col.align === 'right' ? 'text-right' : ''}`}
                    >
                      {col.render ? col.render(item, index) : (item as Record<string, unknown>)[col.key] as ReactNode}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

interface SortableColumn<T> extends Column<T> {
  sortKey?: string;
}

interface SortableTableProps<T> extends Omit<TableProps<T>, 'columns'> {
  columns: SortableColumn<T>[];
  sortKey?: string;
  sortDir?: 'asc' | 'desc';
  onSort?: (key: string) => void;
}

export function SortableTable<T>({
  columns,
  data,
  keyExtractor,
  onRowClick,
  emptyMessage,
  loading,
  stickyHeader,
  className,
  selectedKeys,
  onSelect,
  selectAll,
  onSelectAll,
  sortKey,
  sortDir,
  onSort,
}: SortableTableProps<T>) {
  return (
    <Table
      columns={columns.map((col) => ({
        ...col,
        header: col.sortable ? (
          <button
            onClick={() => col.sortKey && onSort?.(col.sortKey)}
            className="inline-flex items-center gap-1 hover:text-[var(--color-text)] cursor-pointer font-semibold uppercase tracking-wider text-xs"
          >
            {col.header}
            {sortKey === col.sortKey ? (
              sortDir === 'asc' ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronsUpDown className="w-3.5 h-3.5 opacity-40" />
            )}
          </button>
        ) : col.header,
      }))}
      data={data}
      keyExtractor={keyExtractor}
      onRowClick={onRowClick}
      emptyMessage={emptyMessage}
      loading={loading}
      stickyHeader={stickyHeader}
      className={className}
      selectedKeys={selectedKeys}
      onSelect={onSelect}
      selectAll={selectAll}
      onSelectAll={onSelectAll}
    />
  );
}
