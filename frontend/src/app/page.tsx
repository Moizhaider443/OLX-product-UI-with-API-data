'use client';

import { useEffect, useState } from 'react';
import type { Product } from '@/types';
import { getProducts } from '@/lib/api';
import ProductGrid from '@/components/ProductGrid';
import SearchBar, { CATEGORIES } from '@/components/SearchBar';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    setLoading(true);
    getProducts({ search, category: category === 'All' ? undefined : category })
      .then((data) => setProducts(data.products))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [search, category]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <SearchBar onSearch={setSearch} />

      <div className="flex gap-2 mt-6 overflow-x-auto pb-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className="shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border transition-colors"
            style={{
              background: category === cat ? 'var(--olx-green)' : 'var(--bg-card)',
              color: category === cat ? 'white' : 'var(--text-primary)',
              borderColor: category === cat ? 'var(--olx-green)' : 'var(--border)',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {loading ? (
          <p className="text-center py-20" style={{ color: 'var(--text-muted)' }}>Loading...</p>
        ) : (
          <ProductGrid products={products} />
        )}
      </div>
    </div>
  );
}
