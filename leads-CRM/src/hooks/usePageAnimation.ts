import { useState, useCallback } from "react";

export function useSearch<T>(items: T[], keys: (keyof T | string)[]) {
	const [query, setQuery] = useState("");

	const filtered = items.filter((item) => {
		if (!query.trim()) return true;
		const lower = query.toLowerCase();
		return keys.some((key) => {
			const value = item[key as keyof T];
			if (typeof value === "string") return value.toLowerCase().includes(lower);
			if (typeof value === "number") return String(value).toLowerCase().includes(lower);
			return false;
		});
	});

	return { query, setQuery, filtered };
}

export function useSelect<T extends { id: string }>(items: T[]) {
	const [selected, setSelected] = useState<Set<string>>(new Set());
	const [lastSelected, setLastSelected] = useState<string | null>(null);

	const toggle = useCallback((id: string, ctrl: boolean, shift: boolean) => {
		setSelected((prev) => {
			const next = new Set(prev);
			if (ctrl) {
				if (next.has(id)) next.delete(id);
				else next.add(id);
			} else if (shift && lastSelected) {
				const indices = items.map((item) => item.id);
				const start = indices.indexOf(lastSelected);
				const end = indices.indexOf(id);
				const [from, to] = start < end ? [start, end] : [end, start];
				indices.slice(from, to + 1).forEach((i) => next.add(i));
			} else {
				next.clear();
				next.add(id);
			}
			setLastSelected(id);
			return next;
		});
	}, [items, lastSelected]);

	const selectAll = useCallback(() => {
		setSelected(new Set(items.map((item) => item.id)));
	}, [items]);

	const clearSelection = useCallback(() => {
		setSelected(new Set());
		setLastSelected(null);
	}, []);

	return { selected, toggle, selectAll, clearSelection };
}

export function usePagination<T>(items: T[], perPage = 10) {
	const [page, setPage] = useState(1);
	const total = Math.ceil(items.length / perPage);
	const paged = items.slice((page - 1) * perPage, page * perPage);
	const go = (p: number) => setPage(Math.max(1, Math.min(p, total)));
	return { page, total, paged, go, next: () => go(page + 1), prev: () => go(page - 1) };
}

export function useFilters<T>(items: T[]) {
	const [filters, setFilters] = useState<Record<string, string>>({});

	const updateFilter = (key: string, value: string) => {
		setFilters((prev) => {
			const next = { ...prev };
			if (value) next[key] = value;
			else delete next[key];
			return next;
		});
	};

	const filtered = items.filter((item) => {
		return Object.entries(filters).every(([key, val]) => {
			const itemVal = (item as Record<string, unknown>)[key];
			if (itemVal == null) return false;
			return String(itemVal).toLowerCase().includes(val.toLowerCase());
		});
	});

	return { filters, updateFilter, filtered, clearFilters: () => setFilters({}) };
}
