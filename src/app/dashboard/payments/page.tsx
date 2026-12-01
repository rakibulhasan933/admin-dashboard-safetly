import type { Metadata } from 'next';
import { PaymentAnalytics } from '@/components/dashboard/payment-analytics';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { requireBackend } from '@/lib/backend-api';

export const metadata: Metadata = { title: 'Payments', description: 'Review Safetly payment records.' };
export default async function PaymentsPage({ searchParams }: { searchParams?: Promise<{ q?: string }> }) {
  const payload = await requireBackend<{ payments?: any[] }>('/payments', { payments: [] });
  const query = ((await searchParams)?.q ?? '').trim().toLowerCase();
  const rows = (payload.payments ?? []).filter(row => !query || String(row.customerEmail).toLowerCase().includes(query) || String(row.orderId).toLowerCase().includes(query));
  return <div className="space-y-6"><PaymentAnalytics /><Card><CardHeader><CardTitle>All payments</CardTitle><form className="mt-3"><input name="q" defaultValue={query} placeholder="Search email or order" className="h-10 w-full rounded-md border bg-background px-3 md:w-80" /></form></CardHeader><CardContent><div className="overflow-x-auto rounded-xl border"><table className="w-full text-sm"><thead><tr className="border-b text-left"><th className="p-3">Customer</th><th className="p-3">Order</th><th className="p-3">Amount</th><th className="p-3">Status</th><th className="p-3">Date</th></tr></thead><tbody>{rows.map(row => <tr className="border-b" key={row.id}><td className="p-3">{row.customerEmail}</td><td className="p-3 font-mono text-xs">{row.orderId}</td><td className="p-3">৳{Number(row.verifiedAmount ?? row.submittedAmount).toFixed(2)}</td><td className="p-3"><Badge variant={row.status === 'approved' ? 'success' : 'outline'}>{row.status}</Badge></td><td className="p-3">{new Date(row.createdAt).toLocaleString()}</td></tr>)}</tbody></table></div></CardContent></Card></div>;
}
