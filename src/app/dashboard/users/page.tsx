import type { Metadata } from 'next';
import { UsersAdmin } from '@/components/dashboard/users-admin';
import { requireBackend } from '@/lib/backend-api';

export const metadata: Metadata = { title: 'Users & subscriptions', description: 'Manage parents, children, subscriptions, and revenue' };
export default async function UsersPage() {
  const [parentsPayload, plansPayload, paymentsPayload] = await Promise.all([
    requireBackend<{ parents?: any[] }>('/parent-child', { parents: [] }),
    requireBackend<{ pricing?: any[] }>('/pricing', { pricing: [] }),
    requireBackend<{ payments?: Array<{ status: string; verifiedAmount?: string; submittedAmount: string }> }>('/payments', { payments: [] }),
  ]);
  const payments = paymentsPayload.payments ?? [];
  const children = (parentsPayload.parents ?? []).flatMap(parent => (parent.children ?? []).map((child: any) => ({ ...child, parentName: parent.name, parentEmail: parent.email, totalPaid: 0, canManageSubscription: true, subscription: child.expireDate ? { packageName: child.isPremium ? 'Active subscription' : 'Expired subscription', amount: '0', expiresAt: child.expireDate, status: child.isPremium ? 'active' : 'expired' } : null })));
  const revenue = payments.filter(payment => payment.status === 'approved').reduce((total, payment) => total + Number(payment.verifiedAmount ?? payment.submittedAmount), 0);
  return <UsersAdmin revenue={revenue} plans={(plansPayload.pricing ?? []).filter((plan: any) => plan.isActive).map((plan: any) => ({ planId: plan.planId, name: plan.name, price: plan.price }))} children={children} />;
}
