import { cookies } from 'next/headers';

const BACKEND_URL = (process.env.BACKEND_URL ?? 'http://localhost:3000').replace(/\/$/, '');

export async function backendRequest<T>(path: string, init: RequestInit = {}) {
  const store = await cookies();
  const token = store.get('auth')?.value;
  const headers = new Headers(init.headers);
  if (token) headers.set('Authorization', `Bearer ${token}`);
  headers.set('Accept', 'application/json');
  const response = await fetch(`${BACKEND_URL}/v1/api${path}`, { ...init, headers, cache: 'no-store' });
  if (!response.ok) return { response, data: null as T | null };
  return { response, data: await response.json() as T };
}

export async function requireBackend<T>(path: string, fallback: T) {
  const result = await backendRequest<T>(path);
  return result.data ?? fallback;
}
