'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import type { Product } from '@/types';
import { getProduct } from '@/lib/api';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getProduct(Number(id))
      .then(setProduct)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10">
        <p className="text-center" style={{ color: 'var(--text-muted)' }}>Loading...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10 text-center">
        <p style={{ color: 'var(--text-muted)' }}>Product not found.</p>
        <Link href="/" className="underline mt-2 inline-block" style={{ color: 'var(--olx-green)' }}>
          Go back home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <Link href="/" className="text-sm" style={{ color: 'var(--text-muted)' }}>
        &larr; Back to listings
      </Link>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="aspect-square rounded-lg overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
            <img
              src={product.images?.[selectedImage] || 'https://via.placeholder.com/600'}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2 mt-3 overflow-x-auto">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className="shrink-0 w-20 h-20 rounded border-2 overflow-hidden"
                  style={{
                    borderColor: i === selectedImage ? 'var(--olx-green)' : 'transparent',
                  }}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--olx-green)' }}>{product.title}</h1>
          <p className="text-3xl font-bold mt-3" style={{ color: 'var(--text-primary)' }}>
            Rs {product.price.toLocaleString('en-PK')}
          </p>

          <div className="flex gap-4 mt-4 text-sm">
            <span className="px-3 py-1 rounded" style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>{product.condition}</span>
            <span className="px-3 py-1 rounded" style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>{product.category}</span>
          </div>

          <p className="mt-4 leading-relaxed" style={{ color: 'var(--text-primary)' }}>{product.description}</p>

          <div className="mt-6 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Posted on {new Date(product.createdAt).toLocaleDateString('en-PK')}</p>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Location: {product.location}</p>
          </div>

          <div className="mt-6 rounded-lg p-4 border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)' }}>
            <p className="font-semibold" style={{ color: 'var(--olx-green)' }}>{product.seller.name}</p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{product.seller.phone}</p>
            <button
              className="mt-3 w-full py-2.5 rounded-lg text-sm font-semibold transition-colors"
              style={{ background: 'var(--olx-green)', color: 'white' }}
            >
              Chat with Seller
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
