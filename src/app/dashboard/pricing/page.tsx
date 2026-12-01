import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { PricingAdmin } from '@/components/dashboard/pricing-admin';
import { requireBackend } from '@/lib/backend-api';

export const metadata: Metadata = { title: 'Pricing', description: 'Manage pricing plans' };
export default async function PricingPage() {
  const payload = await requireBackend<{ pricing?: any[] }>('/pricing', { pricing: [] });
  if (!payload) redirect('/login');
  const plans = (payload.pricing ?? []).map(plan => ({ ...plan, createdAt: new Date(plan.createdAt).toISOString(), updatedAt: new Date(plan.updatedAt).toISOString() }));
  return <PricingAdmin initialPlans={plans} />;
}
