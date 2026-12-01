import type { Metadata } from 'next';
import { SeoSettingsForm } from '@/components/dashboard/seo-settings-form';
import { requireBackend } from '@/lib/backend-api';

export const metadata: Metadata = { title: 'SEO Settings', description: 'Manage Safetly website SEO settings.' };
const fallback = { homepageTitle: 'Safetly | Smart Parental Control & Family Safety', homepageDescription: 'Safetly helps parents keep children safer with parental controls, screen-time tools, location monitoring, and family protection.', keywords: ['parental control app', 'family safety app', 'child safety', 'Safetly'], ogImage: '/hero.png', twitterTitle: 'Safetly | Smart Parental Control & Family Safety', canonicalSiteUrl: 'https://safetly.app', tutorialVideoUrl: null };
export default async function SeoPage() { const payload = await requireBackend<{ seo?: any[] }>('/seo', { seo: [] }); return <SeoSettingsForm initialSettings={payload.seo?.[0] ?? fallback} />; }
