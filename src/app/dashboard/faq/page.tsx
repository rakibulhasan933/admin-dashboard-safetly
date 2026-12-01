import type { Metadata } from 'next';
import { FaqAdmin } from '@/components/dashboard/faq-admin';
import { requireBackend } from '@/lib/backend-api';

export const metadata: Metadata = { title: 'FAQ', description: 'Manage FAQ categories and items' };
export default async function FaqPage() {
  const [categoryPayload, itemPayload] = await Promise.all([
    requireBackend<{ categories?: any[] }>('/faq/categories', { categories: [] }),
    requireBackend<{ items?: any[] }>('/faq/items', { items: [] }),
  ]);
  const categories = (categoryPayload.categories ?? []).map(row => ({ ...row, createdAt: new Date(row.createdAt).toISOString(), updatedAt: new Date(row.updatedAt).toISOString() }));
  const items = (itemPayload.items ?? []).map(row => ({ ...row, createdAt: new Date(row.createdAt).toISOString(), updatedAt: new Date(row.updatedAt).toISOString() }));
  return <FaqAdmin initialCategories={categories} initialItems={items} />;
}
