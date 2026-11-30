import { useState } from 'react';

export interface CafeItem {
  category: string;
  title: string;
  desc: string;
}

/** As in the original demo, the most recent action (category tab or search) decides what is shown. */
export function useCafeMenu(items: CafeItem[]) {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<'category' | 'search'>('category');

  const matches = (item: CafeItem) => {
    if (mode === 'category') return category === 'all' || item.category === category;
    const term = query.toLowerCase().trim();
    return item.title.toLowerCase().includes(term) || item.desc.toLowerCase().includes(term);
  };
  const visible = items.filter(matches);

  const filter = (next: string) => {
    setCategory(next);
    setMode('category');
  };

  return {
    category,
    query,
    filter,
    search: (next: string) => {
      setQuery(next);
      setMode('search');
    },
    clear: () => {
      setQuery('');
      filter('all');
    },
    isVisible: (title: string) => visible.some((item) => item.title === title),
    visibleCount: visible.length,
  };
}
