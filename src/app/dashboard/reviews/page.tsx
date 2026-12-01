import type { Metadata } from 'next';
import { ReviewsAdmin } from '@/components/dashboard/reviews-admin';
import { requireBackend } from '@/lib/backend-api';

export const metadata: Metadata = { title: 'Reviews', description: 'Manage customer reviews' };
export default async function ReviewsPage() {
  const payload = await requireBackend<{ reviews?: any[] }>('/reviews', { reviews: [] });
  const rows = (payload.reviews ?? []).map(review => ({ ...review, reviewDate: new Date(review.reviewDate).toISOString(), createdAt: new Date(review.createdAt).toISOString(), updatedAt: new Date(review.updatedAt).toISOString() }));
  return <ReviewsAdmin initialReviews={rows} />;
}
