import type { Metadata } from 'next';
import { CouponsAdmin } from '@/components/dashboard/coupons-admin';
import { requireBackend } from '@/lib/backend-api';

export const metadata: Metadata = { title: 'Coupons', description: 'Manage coupon usage and limits' };
export default async function CouponsPage() {
  const payload = await requireBackend<{ coupons?: any[] }>('/coupons', { coupons: [] });
  const coupons = (payload.coupons ?? []).map(row => ({ ...row, expiresAt: row.expiresAt ? new Date(row.expiresAt).toISOString() : null }));
  return <CouponsAdmin initialCoupons={coupons} />;
}
