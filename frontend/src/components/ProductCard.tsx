import Link from 'next/link';
import type { Product } from '@/types';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const imgSrc =
    product.images?.[0] || 'https://via.placeholder.com/400x300?text=No+Image';

  return (
    <Link
      href={`/product/${product.id}`}
      className="group rounded-lg border overflow-hidden transition-shadow hover:shadow-lg"
      style={{
        background: 'var(--bg-card)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="aspect-[4/3] overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
        <img
          src={imgSrc}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-3">
        <p className="text-xl font-bold" style={{ color: 'var(--olx-green)' }}>
          Rs {product.price.toLocaleString('en-PK')}
        </p>
        <p className="text-sm mt-1 line-clamp-1" style={{ color: 'var(--text-primary)' }}>
          {product.title}
        </p>
        <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
          {product.location}
        </p>
      </div>
    </Link>
  );
}
