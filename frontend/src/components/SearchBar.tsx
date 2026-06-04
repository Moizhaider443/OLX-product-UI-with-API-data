'use client';

import { useState } from 'react';

interface Props {
  onSearch: (query: string) => void;
}

const CATEGORIES = [
  'All',
  'Electronics',
  'Furniture',
  'Vehicles',
  'Sports',
  'Music',
  'Appliances',
];

export default function SearchBar({ onSearch }: Props) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Find Cars, Mobile Phones and more..."
        className="flex-1 border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 transition-colors"
        style={{
          background: 'var(--bg-input)',
          borderColor: 'var(--border)',
          color: 'var(--text-primary)',
        }}
      />
      <button
        type="submit"
        className="px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors"
        style={{ background: 'var(--olx-green)', color: 'white' }}
      >
        Search
      </button>
    </form>
  );
}

export { CATEGORIES };
