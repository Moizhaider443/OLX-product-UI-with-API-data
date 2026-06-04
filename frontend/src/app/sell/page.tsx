'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { createProduct } from '@/lib/api';

const CATEGORIES = ['Electronics', 'Furniture', 'Vehicles', 'Sports', 'Music', 'Appliances'];
const CONDITIONS = ['Like New', 'Excellent', 'Good', 'Fair'];

export default function SellPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    category: CATEGORIES[0],
    condition: CONDITIONS[0],
    location: '',
    imageUrls: [''],
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--olx-green)' }}>Sell an Item</h1>
        <p className="mt-4" style={{ color: 'var(--text-muted)' }}>Please login to post an ad.</p>
        <Link
          href="/auth/login"
          className="mt-4 inline-block px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors"
          style={{ background: 'var(--olx-green)', color: 'white' }}
        >
          Login
        </Link>
      </div>
    );
  }

  const addImageField = () => setForm({ ...form, imageUrls: [...form.imageUrls, ''] });
  const removeImageField = (i: number) => {
    const updated = form.imageUrls.filter((_, idx) => idx !== i);
    setForm({ ...form, imageUrls: updated.length ? updated : [''] });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const images = form.imageUrls.filter(Boolean);
    if (!images.length) {
      setError('At least one image URL is required');
      setSubmitting(false);
      return;
    }

    try {
      await createProduct({
        title: form.title,
        description: form.description,
        price: Number(form.price),
        category: form.category,
        condition: form.condition,
        location: form.location,
        images,
        seller: { name: '', phone: '' },
      });
      router.push('/');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const updateImage = (i: number, val: string) => {
    const updated = [...form.imageUrls];
    updated[i] = val;
    setForm({ ...form, imageUrls: updated });
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold" style={{ color: 'var(--olx-green)' }}>Post Your Ad</h1>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        {error && (
          <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded">{error}</p>
        )}

        <div>
          <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Title *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="mt-1 w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 transition-colors"
            style={{
              background: 'var(--bg-input)',
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
            }}
            placeholder="e.g. iPhone 14 Pro Max 256GB"
          />
        </div>

        <div>
          <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Description *</label>
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="mt-1 w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 transition-colors resize-none"
            style={{
              background: 'var(--bg-input)',
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
            }}
            placeholder="Describe your item in detail..."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Price (Rs) *</label>
            <input
              type="number"
              required
              min={1}
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="mt-1 w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 transition-colors"
              style={{
                background: 'var(--bg-input)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            />
          </div>
          <div>
            <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Condition *</label>
            <select
              value={form.condition}
              onChange={(e) => setForm({ ...form, condition: e.target.value })}
              className="mt-1 w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 transition-colors"
              style={{
                background: 'var(--bg-input)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            >
              {CONDITIONS.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Category *</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="mt-1 w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 transition-colors"
              style={{
                background: 'var(--bg-input)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Location *</label>
            <input
              type="text"
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="mt-1 w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 transition-colors"
              style={{
                background: 'var(--bg-input)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
              placeholder="City name"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Image URLs</label>
          {form.imageUrls.map((url, i) => (
            <div key={i} className="flex gap-2 mt-1">
              <input
                type="url"
                value={url}
                onChange={(e) => updateImage(i, e.target.value)}
                className="flex-1 border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 transition-colors"
                style={{
                  background: 'var(--bg-input)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-primary)',
                }}
                placeholder="https://example.com/image.jpg"
              />
              {form.imageUrls.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeImageField(i)}
                  className="text-red-500 text-sm hover:underline"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addImageField}
            className="mt-2 text-sm font-semibold hover:underline"
            style={{ color: 'var(--olx-green)' }}
          >
            + Add another image
          </button>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-2.5 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50"
          style={{ background: 'var(--olx-yellow)', color: '#002f34' }}
        >
          {submitting ? 'Posting...' : 'Post Ad'}
        </button>
      </form>
    </div>
  );
}
