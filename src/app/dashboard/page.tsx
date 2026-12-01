import type { Metadata } from 'next';
import { AdminDashboard } from '@/components/dashboard/admin-dashboard';
import { requireBackend } from '@/lib/backend-api';

export const metadata: Metadata = { title: 'Dashboard', description: 'Administrator dashboard' };
type MePayload = { user?: { id: string; email?: string } };
export default async function DashboardPage() {
  const [parentsPayload, paymentsPayload, mePayload] = await Promise.all([
    requireBackend<{ parents?: Array<{ children?: Array<{ isPremium: boolean }> }> }>('/parent-child', { parents: [] }),
    requireBackend<{ payments?: Array<{ status: string }> }>('/payments', { payments: [] }),
    requireBackend<MePayload>('/auth/me', { user: undefined }),
  ]);
  const parents = parentsPayload.parents ?? [];
  const children = parents.flatMap(parent => parent.children ?? []);
  const payments = paymentsPayload.payments ?? [];
  if (!mePayload.user) return null;
  return <AdminDashboard id={mePayload.user.id} email={mePayload.user.email ?? ''} createdAt={new Date().toISOString()} stats={{ parents: parents.length, children: children.length, premium: children.filter(child => child.isPremium).length, trial: children.filter(child => !child.isPremium).length, payments: payments.length, approvedPayments: payments.filter(payment => payment.status === 'approved').length }} />;
}
