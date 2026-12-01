import type { Metadata } from 'next';
import { TutorialVideoForm } from '@/components/dashboard/tutorial-video-form';
import { requireBackend } from '@/lib/backend-api';

export const metadata: Metadata = { title: 'Tutorial video' };
const fallback = { homepageTitle: 'Safetly | Smart Parental Control & Family Safety', homepageDescription: 'Safetly helps parents keep children safer with parental controls, screen-time tools, location monitoring, and family protection.', keywords: ['parental control app', 'family safety app', 'child safety', 'Safetly'], ogImage: '/hero.png', twitterTitle: 'Safetly | Smart Parental Control & Family Safety', canonicalSiteUrl: 'https://safetly.app', tutorialVideoUrl: null };
export default async function VideoPage() { const payload = await requireBackend<{ seo?: any[] }>('/seo', { seo: [] }); return <TutorialVideoForm initialSettings={payload.seo?.[0] ?? fallback} />; }
